<?php

namespace App\Controller;

class ErrorsController extends \App\Base\Controller {

    public function notfound() {
        $view = new \App\View\Errors\Notfound;
        $this->view($view);
    }

}
