<?php

namespace Core\Config;

abstract class Logger {
    abstract public static function logLevels(): array;
    abstract public static function logFile(): string;
}
