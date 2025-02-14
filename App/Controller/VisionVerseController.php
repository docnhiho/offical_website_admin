<?php

namespace App\Controller;

class VisionVerseController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\Service\VisionVerse();
        $this->view($view);
    }
}