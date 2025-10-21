<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>CampusConnect - Debug</title>
    
    <link rel="stylesheet" href="{{ mix('css/app.css') }}">
    
    <style>
        body {
            background: #f0f0f0;
        }
        .debug-info {
            background: white;
            padding: 20px;
            margin: 20px;
            border: 2px solid #333;
        }
    </style>
</head>
<body>
    <div class="debug-info">
        <h1>DEBUG MODE</h1>
        <p><strong>Mix manifest exists:</strong> {{ file_exists(public_path('mix-manifest.json')) ? 'YES' : 'NO' }}</p>
        <p><strong>app.js exists:</strong> {{ file_exists(public_path('js/app.js')) ? 'YES' : 'NO' }}</p>
        <p><strong>app.css exists:</strong> {{ file_exists(public_path('css/app.css')) ? 'YES' : 'NO' }}</p>
        <p><strong>CSS URL:</strong> {{ mix('css/app.css') }}</p>
        <p><strong>JS URL:</strong> {{ mix('js/app.js') }}</p>
    </div>
    
    <div id="root" style="background: yellow; padding: 20px; margin: 20px;">
        <h2>If React loads, this will be replaced</h2>
        <p>Waiting for React to mount...</p>
    </div>
    
    <script src="{{ mix('js/app.js') }}"></script>
    
    <script>
        console.log('=== DEBUG INFO ===');
        console.log('Root element:', document.getElementById('root'));
        console.log('React loaded:', typeof React !== 'undefined');
        console.log('Script loaded successfully');
    </script>
</body>
</html>
