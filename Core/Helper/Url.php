<?php

namespace Core\Helper;

class Url
{
    private static string $baseUrl;
    private static string $uri;
    private static string $fullUrl;

    /**
     * Get the full url of the app
     * @return string
     */
    public static function getFullUrl(): string
    {
        if (isset(self::$fullUrl)) {
            return self::$fullUrl;
        }
        $protocol = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') ? "https" : "http";
        self::$fullUrl = $protocol . "://" . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
        return self::$fullUrl;
    }

    /**
     * Get base url of the app
     * @return string Always return with end of '/', Ex: https://abc.com/
     */
    public static function getBaseUrl(): string
    {
        if (isset(self::$baseUrl)) {
            return self::$baseUrl;
        }
        // Get the protocol (http or https)
        $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http';
        $domain = $_SERVER['HTTP_HOST'];

        $basePath = rtrim(dirname($_SERVER['SCRIPT_NAME']), DIRECTORY_SEPARATOR);
        // Replace backslashes with forward slashes
        $basePath = str_replace(DIRECTORY_SEPARATOR, '/', $basePath);

        self::$baseUrl = $protocol . '://' . $domain . $basePath . '/';

        return self::$baseUrl;
    }

    public static function getURI(): string
    {
        if (isset(self::$uri)) {
            return self::$uri;
        }
        $preg = preg_quote(self::getBaseUrl(), '/');
        self::$uri = preg_replace('/^' . $preg . '/', '', self::getFullUrl());
        return self::$uri;
    }
}
