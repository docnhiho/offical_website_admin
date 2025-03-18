<?php

namespace App\Controller;

use App\Helper\ArrayUtil;
use App\Model\UserModel as UserModel;
use App\Model\Shop\ProductTypeModel as ProductTypeModel;
use App\Model\Shop\AttrModel as ShopAttrModel;
use App\Model\Shop\AttrValueModel as ShopAttrValueModel;

class AdminController extends \App\Base\Controller {

    public function index() {
        $this->dashboard();
    }
    
    public function dashboard() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Dashboard();
        $this->view($view);
    }

    public function ctaForm() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\CtaForm();
        $this->view($view);
    }

    public function technology() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Technology();
        $this->view($view);
    }
    public function technologyCategory() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\TechnologyCategory();
        $this->view($view);
    }
    public function technologyListing() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\TechnologyListing();
        $this->view($view);
    }

    public function service() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Service();
        $this->view($view);
    }

    public function serviceListing() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\ServiceListing();
        $this->view($view);
    }

    public function serviceCategory() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\ServiceCategory();
        $this->view($view);
    }

    public function company() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Company();
        $this->view($view);
    }

    public function awards() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Awards();
        $this->view($view);
    }

    public function contact() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Contact();
        $this->view($view);
    }
    public function clients() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Clients();
        $this->view($view);
    }
    public function brandType() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\BrandType();
        $this->view($view);
    }

    public function mediaList() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\MediaList();
        $this->view($view);
    }

    public function mediaType() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\MediaType();
        $this->view($view);
    }

    public function suggSection() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\SuggSection();
        $this->view($view);
    }

    public function mediaCtaBanner() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\mediaCtaBanner();
        $this->view($view);
    }

    public function setting() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Setting();
        $this->view($view);
    }
    public function settingParam() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\SettingParam();
        $this->view($view);
    }
    public function settingAdvanced() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\SettingAdvanced();
        $this->view($view);
    }
    
    public function content() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Content();
        $this->view($view);
    }
    
    public function post() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Post();
        $this->view($view);
    }
    
    public function postTag() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\PostTag();
        $this->view($view);
    }
    
    public function postManagement() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\PostManagement();
        $this->view($view);
    }
    
    public function postType() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\PostType();
        $this->view($view);
    }
    
    public function postReportPattern() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\PostReportPattern();
        $this->view($view);
    }
    
    public function postReport() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\PostReport();
        $this->view($view);
    }
    
    public function postOtherAction() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\PostOtherAction();
        $this->view($view);
    }
    
    public function staticPage(){
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\StaticPage();
        $this->view($view);
    }
    
    public function user(){
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\User();
        $userModel = new UserModel();
        $view->userRoles = $userModel->fieldRole->schema()->enum;
        $this->view($view);
    }
    public function data(){
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Data();
        $this->view($view);
    }
    public function contactForm(){
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\ContactForm();
        $this->view($view);
    }
    
    public function shop() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\Shop();
        $this->view($view);
    }
    
    public function shopType() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\ShopType();
        $this->view($view);
    }
    
    public function shopAttr() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\ShopAttr();
        $this->view($view);
    }
    
    public function shopProduct() {
        $this->checkRole(UserModel::VALUE_ROLE__ASSISTANT);
        
        $view = new \App\View\Admin\ShopProduct();
        $productTypeModel = new ProductTypeModel();
        $productTypeModel->fieldId->setValue(-1);
        $attrModel = new ShopAttrModel();
        $attrValueModel = new ShopAttrValueModel();
        $categories = $productTypeModel->getAllChild();
        $categories = ArrayUtil::flatten(['directChilds' => $categories], 'directChilds');
        foreach ($categories as $category){
            if ($category instanceof ProductTypeModel){
                $category = ProductTypeModel::cast($category);
                $view->categories[] = $category->toArray();
            }
        }

        $attrModel->fieldId->setOrder(\App\Base\DbIF::ORDER_ASC);
        $attrs = $attrModel->find();
        if (!empty($attrs)){
            foreach ($attrs as $attr) {
                $attr = ShopAttrModel::cast($attr);
                $view->attrs[$attr->fieldId->getValue()] = $attr->fieldTitle->getValue();
            }
        }

        $attrValueModel->fieldIdAttr->setOrder(\App\Base\DbIF::ORDER_ASC);
        $attrValueModel->fieldId->setOrder(\App\Base\DbIF::ORDER_ASC);
        $attrValues = $attrValueModel->find();
        $view->attrValues = [];
        foreach ($attrValues as $attrValue){
            $attrValue = ShopAttrValueModel::cast($attrValue);
            $view->attrValues[] = $attrValue->toArray();
        }
        $this->view($view);
    }
    
    // For internal use ONLY ---------------------------------------------------
    private function checkRole(int $minRole){
        $currentUserRole = -1;
        if (!empty($this->userInfo)){
            $currentUserRole = $this->userInfo['role'] * 1;
        }
        if ($currentUserRole < $minRole){
            $this->redirect('user/login');
        }
    }
}
