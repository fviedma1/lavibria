<?php
/**
 * Script para generar posts usando la API REST de WordPress
 * Este script se puede ejecutar desde cualquier lugar con PHP
 */

// Configuración
$api_url = 'https://wp.voltic.dev/wp-json/wp/v2';
$username = 'hugo';
$password = 'MHyBL90OSLx7t6sHbHRyGq98';

// Habilitar visualización de errores
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Función para obtener token de autenticación
function get_auth_header($username, $password) {
    return 'Basic ' . base64_encode($username . ':' . $password);
}

// Función para hacer peticiones a la API
function api_request($url, $method = 'GET', $data = null, $headers = []) {
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false); // Desactivar verificación SSL para pruebas
    curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false); // Desactivar verificación SSL para pruebas
    
    if ($data) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
        $headers[] = 'Content-Type: application/json';
    }
    
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    
    // Añadir debug info
    curl_setopt($ch, CURLOPT_VERBOSE, true);
    $verbose = fopen('php://temp', 'w+');
    curl_setopt($ch, CURLOPT_STDERR, $verbose);
    
    $response = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    
    // Debug info
    if ($response === false) {
        echo "Error CURL: " . curl_error($ch) . "\n";
    }
    
    rewind($verbose);
    $verboseLog = stream_get_contents($verbose);
    echo "Verbose info:\n", $verboseLog, "\n";
    
    echo "URL: $url\n";
    echo "Status: $status\n";
    echo "Response: $response\n\n";
    
    curl_close($ch);
    
    return [
        'status' => $status,
        'body' => json_decode($response, true)
    ];
}

// Array de palabras para títulos
$palabras = array(
    'Test', 'Prueba', 'Demo', 'Ejemplo', 'Muestra',
    'Prototipo', 'Beta', 'Experimental', 'Piloto', 'Ensayo',
    'Verificación', 'Control', 'Sample', 'Preview', 'Draft'
);

// Autenticación
$auth_header = get_auth_header($username, $password);
echo "Auth Header: " . $auth_header . "\n";

// Test de conexión
echo "Probando conexión...\n";
$test = api_request($api_url . '/posts?per_page=1', 'GET', null, ['Authorization: ' . $auth_header]);

if ($test['status'] !== 200) {
    die("Error de autenticación o conexión. Status: " . $test['status']);
}

// 1. Obtener o crear la categoría header
echo "Buscando categoría header...\n";
$categories = api_request($api_url . '/categories?search=header', 'GET', null, ['Authorization: ' . $auth_header]);
$header_id = null;

if (empty($categories['body'])) {
    $result = api_request($api_url . '/categories', 'POST', [
        'name' => 'header',
        'description' => 'Categoría principal'
    ], ['Authorization: ' . $auth_header]);
    
    if ($result['status'] === 201) {
        $header_id = $result['body']['id'];
        echo "Categoría header creada con ID: $header_id\n";
    } else {
        die("Error al crear la categoría header. Status: " . $result['status']);
    }
} else {
    $header_id = $categories['body'][0]['id'];
    echo "Categoría header encontrada con ID: $header_id\n";
}

// 2. Obtener o crear la subcategoría test
echo "Buscando subcategoría test...\n";
$categories = api_request($api_url . '/categories?search=test', 'GET', null, ['Authorization: ' . $auth_header]);
$test_id = null;

if (empty($categories['body'])) {
    $result = api_request($api_url . '/categories', 'POST', [
        'name' => 'test',
        'description' => 'Subcategoría de prueba',
        'parent' => $header_id
    ], ['Authorization: ' . $auth_header]);
    
    if ($result['status'] === 201) {
        $test_id = $result['body']['id'];
        echo "Subcategoría test creada con ID: $test_id\n";
    } else {
        die("Error al crear la subcategoría test. Status: " . $result['status']);
    }
} else {
    $test_id = $categories['body'][0]['id'];
    // Actualizar parent si es necesario
    api_request($api_url . '/categories/' . $test_id, 'POST', [
        'parent' => $header_id
    ], ['Authorization: ' . $auth_header]);
    echo "Subcategoría test encontrada con ID: $test_id\n";
}

// 3. Crear los posts
$total_posts = 100;
$created = 0;

for ($i = 0; $i < $total_posts; $i++) {
    // Generar título aleatorio
    shuffle($palabras);
    $titulo = implode(' ', array_slice($palabras, 0, rand(2, 3)));
    
    // Crear post
    $post_data = [
        'title' => $titulo,
        'content' => 'Este es un post de prueba en la subcategoría test. Lorem ipsum dolor sit amet.',
        'status' => 'publish',
        'categories' => [$test_id]
    ];
    
    $result = api_request($api_url . '/posts', 'POST', $post_data, ['Authorization: ' . $auth_header]);
    
    if ($result['status'] === 201) {
        $created++;
        if ($created % 10 === 0) {
            echo "Creados $created de $total_posts posts...\n";
        }
    } else {
        echo "Error al crear post. Status: " . $result['status'] . "\n";
    }
}

echo "¡Proceso completado! Se han creado $created posts en la subcategoría test.\n";
