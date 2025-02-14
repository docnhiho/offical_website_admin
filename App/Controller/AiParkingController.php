<?php

namespace App\Controller;

class AiParkingController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\Service\AiParking();
        $this->view($view);
    }
}