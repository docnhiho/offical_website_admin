<?php

namespace App\Config;

use Core\Helper\Logger\LogLevel;

class Logger extends \Core\Config\Logger {
    /**
     * List of log level that will get the information and perform log task, ex: write log content to file
     * @return array
     */
    public static function logLevels(): array{
        return [];
    }

    /**
     * The file to write log into
     * @return string
     */
    public static function logFile(): string {
        $now = date('Ymd');
        return __DIR__ . '/../logs/log_' . $now . '.txt';
    }
}
