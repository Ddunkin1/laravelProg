<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title>CampusConnect - Student & Faculty Management</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.gstatic.com/" crossorigin="" />
        <link
            rel="stylesheet"
            as="style"
            onload="this.rel='stylesheet'"
            href="https://fonts.googleapis.com/css2?display=swap&family=Lexend:wght@400;500;700;900&family=Noto+Sans:wght@400;500;700;900"
        />
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>

        <style>
            body {
                font-family: Lexend, "Noto Sans", sans-serif;
                margin: 0;
                padding: 0;
            }
        </style>
    </head>
    <body>
        <div id="app"></div>
        
        <!-- Laravel Mix JS -->
        <script src="{{ mix('js/app.js') }}"></script>
    </body>
</html>
