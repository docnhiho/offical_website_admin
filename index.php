<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

include_once 'Core/autoload.php';
include_once 'vendor/autoload.php';

use Core\App;

$app = new App();
$app->run();