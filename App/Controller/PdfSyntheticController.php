<?php

namespace App\Controller;

class PdfSyntheticController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\PdfSynthetic\Main();
        $this->view($view);
    }
}