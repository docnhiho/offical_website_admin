<?php
namespace Core;
abstract class View{
    public function __construct() {
        //
    }
    /**
     * Output the web's interface
     */
    abstract public function render();
}