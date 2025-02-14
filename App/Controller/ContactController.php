<?php
namespace App\Controller;
class ContactController extends \App\Base\Controller{
    public function index(){
        $view = new \App\View\Contact\Index();
        $this->view($view);
    }
}