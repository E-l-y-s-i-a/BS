var GLOAB_AREACODE = null;
var GLOAB_AREANAME = null;
var channel_type = "JSHRSS_WEB";
var token = null;
var SBJ = "329900";
var SBJName = "省本级";
var getAreaFromStorage = "false";       //是否从storage中获取到的区划

var userInfoUrl = "/zuul/api/auth/queryUserInfo";
var cityChannelUrl = "/api/ggfw-channel-center/cityChannel/getCityChannel";
var hotFunctionUrl = "/api/ggfw-channel-center/function/getHotFunction";
var preFunctionUrl = "/api/ggfw-channel-center/function/getPreFunction";
var mainThemeMenuUrl = "/api/ggfw-channel-center/channelMenu/getChannelMenu";
var classisedFunctionUrl = "/api/ggfw-channel-center/function/getClassifiedFunction";
var functionUrl = "/api/ggfw-channel-center/function/getFunction";
var queryFunctionUrl = "/api/ggfw-channel-center/function/getQueryFunction";
var themeFunctionUrl = "/api/ggfw-channel-center/function/getThemeFunction";
var searchFunctionUrl = "/api/ggfw-channel-center/search/functionSearch";
var mindFunctionUrl = "/api/ggfw-channel-center/search/functionMind";
var functionFeedbackUrl = "/api/ggfw-channel-center/search/functionFeedback";
var policyUrl = "/api/ggfw-channel-center/search/learningSearch";
var policyInfoUrl = "/api/ggfw-channel-center/search/learningSearchInfo";
var questionUrl = "/api/ggfw-channel-center/search/queryAction";
var logoutUrl = "/zuul/api/auth/logOut";
var getTokenByTempCode = "/zuul/api/auth/open/login";
var notReadMessageUrl = "/api/ggfw-person-user-center/person/message/queryNotReadMessageCount";
var checkFunctionUrl = "/api/ggfw-channel-center/functionAccess/checkFunctionAuth";
var collectionFunctionOk = "/api/ggfw-person-user-center/collection/saveUserCollection";
var collectionFunctionCancle = "/api/ggfw-person-user-center/collection/cancelUserCollection";
var subFunctionUrl = "/api/ggfw-channel-center/function/getSubFunction";
var serviecListUrl = "/api/ggfw-channel-center/service/getServiceList";
var inventoryGuideUrl = "/api/ggfw-channel-center/service/getInventoryGuide";
var faceAuthResultUrl = "/api/ggfw-basic-center/faceAuth/queryState";
var twiceAuthHandleUrl = "/api/ggfw-channel-center/functionAccess/twiceAuthHandle";
var xzxkUrl = "/api/ggfw-business-center/publicNotice/administrativeLicenseQuery"; //行政许可
var punishUrl = "/api/ggfw-business-center/publicNotice/administrativePublishQuery"; //行政处罚
var cataUrl = "/api/ggfw-affair-base-center/double/affair/list"; //行政许可目录
var areaUrl = "/api/ggfw-basic-center/dictionary/findByParent/area"; //行政区划
var noticeUrl = "/api/ggfw-affair-base-center/double/arbitration/notice/query";//仲裁公告
var arbitrationUrl = "/api/ggfw-affair-base-center/double/arbitration/doc/query";//仲裁文书
var arbitrationDownUrl = "/api/ggfw-affair-base-center/double/arbitration/doc/download"; //文件下载
var ldnlzcjdListUrl = "/api/ggfw-business-center/ldnlzcjd/queryNticePushTitle"; //劳动能力再次鉴定列表
var ldnlzcjdDetailrl = "/api/ggfw-business-center/ldnlzcjd/queryNticePushDetaile"; //劳动能力再次鉴定详情
var hotSpotUrl = "/api/ggfw-basic-center/dictionary/findByCode/hotSpot";
var ldnlzcjdOldListUrl = "/api/ggfw-business-center/ldnlzcjd/getLdnlzcjdList";
var zcpsgsggListUrl = "/api/ggfw-business-center/zcps/queryAllDataForPublic"; //职称评审公示公告
var zcpsDownloadFileUrl = "/api/ggfw-business-center/zcps/zcpsDownloadFile"; //职称评审公示公告附件下载
var nmggzbzjUrl = "/api/ggfw-business-center/nmggz/queryAllDataForPublic"; //农民工工资保证金公示公告
var rcrsRlzyUrl = "/api/ggfw-business-center/rsrc/getRlzyYwbagsInfo"; //人力资源业务备案公告
var rclhgsUrl = "/api/ggfw-business-center/rsrc/queryPublicitList"; //人才落户公示拟通过公示查询
var rclhgsDetailUrl = "/api/ggfw-business-center/rsrc/queryPublicitListDetl"; //人才落户公示人员查询
var sdgglbcxUrl = "/api/ggfw-business-center/ldnlzcjd/queryDecidenoticenSendInfoList"; //送达公告列表查询接口
var sdggDetailUrl = "/api/ggfw-business-center/ldnlzcjd/queryDecidenoticenSendInfo"; //送达公告详情查询
var areaListUrl =  "/api/ggfw-basic-center/dictionary/findAreaJsChildrenToCounty" //行政区划江苏省 - 市 - 区;
var queryAuthCodeUrl =  "/api/ggfw-person-user-center/sso/queryAuthCode" //获取认证code;
var getAccessTokenWithAppIdUrl =  "/zuul/api/auth/open/getAccessTokenWithAppId" //依据appId获取Token;
var bcjtListjUrl = "/api/ggfw-business-center/bcjtlq/queryAllDataForPublic"; //获取病残津贴公示列表
var bcjtDetailUrl = "/api/ggfw-business-center/bcjtlq/queryDetailForPublic"; //获取病残津贴公示详情
var bcjtBase64Url = "/api/ggfw-business-center/bcjtlq/queryBase64ForPublic"; //获取病残津贴公示base64文件
var tsgzListjUrl = "/api/ggfw-business-center/bcjtlq/querySpecialAllDataForPublic"; //获取病残津贴公示列表
var tsgzDetailUrl = "/api/ggfw-business-center/bcjtlq/querySpecialDetailForPublic"; //获取病残津贴公示详情
var tsgzBase64Url = "/api/ggfw-business-center/bcjtlq/querySpecialBase64ForPublic"; //获取病残津贴公示base64文件
var uploadDataUrl = "/api/ggfw-channel-center-log/monitor/uploadData"; //日志记录


function getCity(){
    var storage = window.localStorage;
    if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
        var vueValue = JSON.parse(storage.vuex);
        if(vueValue.home != null && vueValue.home != "" && vueValue.home != undefined){
            if(vueValue.home.areaCode != null && vueValue.home.areaCode != "" && vueValue.home.areaCode != undefined){
                GLOAB_AREACODE = vueValue.home.areaCode
                GLOAB_AREANAME = vueValue.home.cityname;
                getAreaFromStorage = "true";
                saveSessionStorageCity(vueValue.home.areaCode, vueValue.home.cityname);
            }else{
                getSessionStorageCity();
            }
        }else{
            getSessionStorageCity();
        }
    }else{
        getSessionStorageCity();
    }
    return GLOAB_AREANAME;
}

function getSessionStorageCity(){
    var storage = window.sessionStorage;
    if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
        var vueValue = JSON.parse(storage.vuex);
        if(vueValue.home != null && vueValue.home != "" && vueValue.home != undefined){
            if(vueValue.home.areaCode != null && vueValue.home.areaCode != "" && vueValue.home.areaCode != undefined){
                GLOAB_AREACODE = vueValue.home.areaCode;
                GLOAB_AREANAME = vueValue.home.cityname;
            }else{
                GLOAB_AREACODE = SBJ;
                GLOAB_AREANAME = SBJName;
                saveSessionStorageCity(GLOAB_AREACODE, GLOAB_AREANAME);
            }
        }else{
            GLOAB_AREACODE = SBJ;
            GLOAB_AREANAME = SBJName;
            saveSessionStorageCity(GLOAB_AREACODE, GLOAB_AREANAME);
        }
    }else{
        GLOAB_AREACODE = SBJ;
        GLOAB_AREANAME = SBJName;
        saveSessionStorageCity(GLOAB_AREACODE, GLOAB_AREANAME);
    }
}

/* 将地区信息保存至sessionStorage中 */
function saveSessionStorageCity(areaCode, areaName){
    //将地市信息存放入storage中
    var storage = window.sessionStorage;
    let home = new Object;
    home.areaCode = areaCode;
    home.cityname = areaName;
    if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
        let vuex = JSON.parse(storage.vuex);
        if(vuex.home){
            vuex.home.areaCode = areaCode;
            vuex.home.cityname = areaName;
        }else{
            vuex.home = home;
        }
        window.sessionStorage.setItem("vuex", JSON.stringify(vuex));
    }else{
        let obj = Object.create(null);
        obj.home = home;
        window.sessionStorage.setItem("vuex", JSON.stringify(obj));
    }
}

function saveLocalStorageCity(areaCode, areaName){
    //将地市信息存放入localStorage中
    var localStorage = window.localStorage;
    let home = new Object;
    home.areaCode = areaCode;
    home.cityname = areaName;
    if(localStorage.length > 0 && localStorage.vuex != null && localStorage.vuex != undefined){
        let vuex = JSON.parse(localStorage.vuex);
        if(vuex.home){
            vuex.home.areaCode = areaCode;
            vuex.home.cityname = areaName;
        }else{
            vuex.home = home;
        }
        window.localStorage.setItem("vuex", JSON.stringify(vuex));
    }else{
        let obj = Object.create(null);
        obj.home = home;
        window.localStorage.setItem("vuex", JSON.stringify(obj));
    }
}

/* 获取Token */
function getToken(){
    /*var webuser = new Object();
    var user = new Object;
    user.token = "28bd1db0-064a-459c-a455-3c58e77aa880";
    webuser.webuser = user;
    window.sessionStorage.setItem("vuex", JSON.stringify(webuser));*/
    var storage = window.sessionStorage;
    if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
        var user = JSON.parse(storage.vuex);
        if(user.webuser != null && user.webuser != "" && user.webuser != undefined){
            if(user.webuser.token != null && user.webuser.token != "" && user.webuser.token != undefined){
                token = user.webuser.token;
            }
        }
    }
}

/* 设置Token */
function setToken(accessToken, appId){
    getCity();
    var storage = window.sessionStorage;
    if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
        var vueValue = JSON.parse(storage.vuex);
        if(vueValue.webuser != null && vueValue.webuser != "" && vueValue.webuser != undefined){
            vueValue.webuser.appId = appId;
            vueValue.webuser.token = accessToken;
        }else{
            var user = new Object;
            user.token = accessToken;
            user.appId = appId;
            vueValue.webuser = user;
        }
        window.sessionStorage.setItem("vuex", JSON.stringify(vueValue));
    }
}

/* 清理Token */
function clearToken(){
    var storage = window.sessionStorage;
    if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
        var user = JSON.parse(storage.vuex);
        if(user.webuser != null && user.webuser != "" && user.webuser != undefined){
            if(user.webuser.token != null && user.webuser.token != "" && user.webuser.token != undefined){
                user.webuser.token = null;
                window.sessionStorage.setItem("vuex", JSON.stringify(user));
            }
        }
    }
}

function getImpAppId(){
    let reqAppId = "";
    var storage = window.sessionStorage;
    if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
        var user = JSON.parse(storage.vuex);
        if(user.webuser != null && user.webuser != "" && user.webuser != undefined){
            if(user.webuser.appId != null && user.webuser.appId != "" && user.webuser.appId != undefined){
                reqAppId = user.webuser.appId;
            }
        }
    }
    return reqAppId;
}

/* 获取用户信息 */
function getUserInfo(callback){
    getToken();
    if(token != null && token != ""){
        $.ajax({
            type : 'post',
            headers: {
                'channel-type': channel_type,
                'Content-Type': 'application/json;charset=UTF-8',
                'Access-Token': token
            },
            url : userInfoUrl,
            success : function(data, textStatus, jqXHR) {
                if(data.appcode == "0"){
                    callback(data.map.userInfo);
                }else{
                    parent.showMessage(data.msg, 'error');
                }
            },
            error : function(jqXHR, textStatus, errorThrown) {
                if(jqXHR.status == 401){
                    parent.showMessage("请重新登录！", 'error');

                    //取消CA轮训
                    // parent.clearCaInt();
                }
            }
        });
    }
}

function setUserInfo(userInfo){
    var storage = window.sessionStorage;
    if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
        var vueValue = JSON.parse(storage.vuex);
        if(vueValue.webuser != null && vueValue.webuser != "" && vueValue.webuser != undefined){
            vueValue.webuser.ident = userInfo.userType;

            if(userInfo.userType == '1'){
                vueValue.webuser.name = userInfo.name;
                vueValue.webuser.userinfo = userInfo;
            }else if(userInfo.userType == '2'){
                vueValue.webuser.unitinfo = userInfo;
                vueValue.webuser.name = userInfo.username;
            }
        }
        window.sessionStorage.setItem("vuex", JSON.stringify(vueValue));
    }
}

/* 获取未读消息数量 */
function getNotReadMessage(callback){
    var formdata = new Object;
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8',
            'Access-Token': token
        },
        url : notReadMessageUrl,
        data: JSON.stringify(formdata),
        success : function(data, textStatus, jqXHR) {
            if(data.appcode == "0"){
                callback(data.map.count);
            }else{
                parent.showMessage(data.msg, 'error');
            }
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/* 查询地市频道 */
function getCityChannel(callback){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type
        },
        url : cityChannelUrl,
        success : function(data, textStatus, jqXHR) {
            callback(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

function getFunction(formdata, callback){
    getCity();
    formdata.areaCode = GLOAB_AREACODE;
    functionAjaxRequest(formdata, functionUrl ,callback);
}

function getQueryFunction(formdata, callback){
    getCity();
    formdata.areaCode = GLOAB_AREACODE;
    functionAjaxRequest(formdata, queryFunctionUrl ,callback);
}

function getSearchFunction(formdata, callback){
    getCity();
    formdata.areaCode = GLOAB_AREACODE;
    functionAjaxRequest(formdata, searchFunctionUrl ,callback);
}

function getMindFunction(formdata, callback){
    functionAjaxRequest(formdata, mindFunctionUrl ,callback);
}

function functionFeedback(querySeq,functionSourceNo) {
    var formdata = new Object;
    formdata.querySeq = querySeq;
    formdata.itemIndex = functionSourceNo;
    functionAjaxRequest(formdata, functionFeedbackUrl ,null);
}

function getThemeFunction(formdata, callback){
    getCity();
    formdata.areaCode = GLOAB_AREACODE;
    functionAjaxRequest(formdata, themeFunctionUrl ,callback);
}

function getSearchPolicy(formdata, callback){
    functionAjaxRequest(formdata, policyUrl ,callback);
}

function getSearchQuestion(formdata, callback){
    functionAjaxRequest(formdata, questionUrl ,callback);
}

function getSearchPolicyInfo(formdata, callback){
    functionAjaxRequest(formdata, policyInfoUrl ,callback);
}

function getHotSpotAjaxRequest(callback){
    $.ajax({
        type : 'get',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        url : hotSpotUrl,
        success : function(data, textStatus, jqXHR) {
            if(data.appcode == "0"){
                callback(data.map.result);
            }else{
                parent.showMessage(data.msg, 'error');
            }
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

function functionAjaxRequest(formdata, url, callback){
    getToken();
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8',
            'Access-Token': token
        },
        url : url,
        data: JSON.stringify(formdata),
        success : function(data, textStatus, jqXHR) {
            if(data.appcode == "0"){
                callback(data.map.list);
            }else{
                parent.showMessage(data.msg, 'error');
            }
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/* 获取分类的服务 */
function getClassisedFunction(count, parameterName, parameterValue){
    getCity();
    var formdata = new Object;
    formdata.areaCode = GLOAB_AREACODE;
    formdata.count = count;
    formdata.type = "main";
    formdata.parameterName = parameterName;
    formdata.parameterValue = parameterValue;
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8',
            'Access-Token': token
        },
        url : classisedFunctionUrl,
        data: JSON.stringify(formdata),
        success : function(data, textStatus, jqXHR) {
            if(data.appcode == "0"){
                showClassisedFunction(data.map.all);
            }else{
                parent.showMessage(data.msg, 'error');
            }
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/** 事项认证，通过后跳转事项列表
 *  functionId     功能ID
 *  extendInfo     拓展信息
 *  serviceObject  服务对象
 * */
function checkFunctionAuth(functionId, extendInfo, serviceObject, areaCode, functionCode){
    var loadIndex = parent.showLoading();
    getToken();
    getCity();
    let reqAppId = getImpAppId();
    var formdata = new Object;
    if(areaCode){
        formdata.areaCode = areaCode;
    }else{
        formdata.areaCode = GLOAB_AREACODE;
    }
    formdata.functionId = functionId;
    if(functionCode){
        formdata.functionCode = functionCode;
    }
    formdata.extendInfo = extendInfo;
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8',
            'Access-Token': token,
            'app-id': reqAppId
        },
        url : checkFunctionUrl,
        data: JSON.stringify(formdata),
        success : function(data, textStatus, jqXHR) {
            parent.closeLoad(loadIndex);
            if(data.appcode == "0"){
                //跳转到新的受理界面
                parent.showAffair(data.map.url);
            }else if(data.appcode == "04020009"){
                parent.showMessage(data.msg, "warning");
                //展示二维码界面-进行二次扫码
                parent.showQrcode(data.map.data);
            }else{
                parent.showMessage(data.msg, 'error');
            }
        },
        error : function(jqXHR, textStatus, errorThrown) {
            parent.closeLoad(loadIndex);
            returnJudgement(jqXHR, functionId, extendInfo, serviceObject, areaCode, functionCode);
        }
    });
}

/* 二次认证处理 */
function checkTwiceAuth(formdata){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8',
            'Access-Token': token
        },
        url : twiceAuthHandleUrl,
        data: JSON.stringify(formdata),
        success : function(data, textStatus, jqXHR) {
            if(data.appcode == "0"){
                //跳转到新的受理界面
                parent.showAffair(data.map.url);
            }
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

function returnJudgement(jqXHR, functionId, extendInfo, serviceObject, areaCode, functionCode){
    if(jqXHR.status == 401){
        parent.showMessage("请重新登录！", 'error');

        //取消CA轮训
        // parent.clearCaInt();
    }else{
        var response = jqXHR.responseJSON;
        if(response != null && response != undefined && response.appcode != "0"){
            var obj = null;
            if(response.appcode == "04020002"){
                obj ={
                    type:"showSweetAlert",
                    close:"false",
                    title:"温馨提示",
                    content:"该操作需要登录",
                    btn:["取消","去登录"],
                    callBack2:function(){
                        parent.gotoLogin(functionId, extendInfo, serviceObject, areaCode, functionCode);
                    }
                };
                parent.showConfirmMessage(obj);

                //取消CA轮训
                // parent.clearCaInt();
            }else if(response.appcode == "04020006"){
                obj ={
                    type:"showSweetAlert",
                    close:"false",
                    title:"温馨提示",
                    content:(response.message == undefined?response.msg:(response.status + ":" + response.message)),
                    btn:["取消","去完善"],
                    callBack2:function(){
                        parent.infoProtect("person", functionId);
                    }
                };
                parent.showConfirmMessage(obj);
            }else if(response.appcode == "04020007"){
                obj ={
                    type:"showSweetAlert",
                    close:"false",
                    title:"温馨提示",
                    content:(response.message == undefined?response.msg:(response.status + ":" + response.message)),
                    btn:["取消","去完善"],
                    callBack2:function(){
                        parent.infoProtect("company");
                    }
                };
                parent.showConfirmMessage(obj);
            }else if(response.appcode == "04020010"){//功能服务运维中等
                obj ={
                    type:"showSweetAlert",
                    close:"false",
                    title:"温馨提示!",
                    content:(response.message == undefined?response.msg:(response.status + ":" + response.message)),
                    btn:[0, "确定"],
                    callBack2:function(){
                        parent.closeConfirmMessage(obj);
                    }
                };
                parent.showConfirmMessage(obj);
            }else if(response.appcode == "04020016"){//提升用户认证登记
                obj ={
                    type:"showSweetAlert",
                    close:"false",
                    title:"温馨提示!",
                    content:(response.message == undefined?response.msg:(response.status + ":" + response.message)),
                    btn:["取消", "确定"],
                    callBack2:function(){
                        parent.toUpPersonAuthLevel();
                    }
                };
                parent.showConfirmMessage(obj);
            }else {
                parent.showMessage((response.message == undefined?response.msg:(response.status + ":" + response.message)), 'error');
            }
        }else{
            parent.showMessage("请求失败", 'error');
        }
    }
}

function getSubFunction(id, functionId, functionSourceNo, type, level){
    var className = $("#" + (id + "-div"))[0].className;
    var num = $("#" + id)[0].childNodes.length;
    if(className.indexOf("in") <= 0 && $("#" + id)[0].childNodes.length <=0 ){
        getToken();
        getCity();
        var formdata = new Object;
        formdata.areaCode = GLOAB_AREACODE;
        formdata.functionId = functionId;
        formdata.functionSourceNo = functionSourceNo;
        formdata.level = level;
        if(SERVICEOBJECT != null && SERVICEOBJECT != "" && SERVICEOBJECT != undefined && SERVICEOBJECT != "undefined"){
            formdata.serviceObject = SERVICEOBJECT;
        }
        $.ajax({
            type : 'post',
            headers: {
                'channel-type': channel_type,
                'Content-Type': 'application/json;charset=UTF-8',
                'Access-Token': token
            },
            url : subFunctionUrl,
            data: JSON.stringify(formdata),
            success : function(data, textStatus, jqXHR) {
                if(data.appcode == "0"){
                    $("#" + id).empty();
                    if(data.map.list != null && data.map.list.length > 0){
                        $.each(data.map.list, function(k, v){
                            var html = "";
                            if(level == 1){
                                if(!v.hasSub){
                                    if(type == "query"){
                                        html += "<div class='panel-body_fz'><span class='title' onclick='checkFunctionAuth(\"" + v.functionId + "\", null, \"" + v.serviceObject + "\")' ><i class='inco_lbyq'></i>"+v.functionName+"</span><div class='panel_box'>";
                                    }else{
                                        html += "<div class='panel-body_fz'><span class='title' title='"+(v.functionName)+"' onclick='checkFunctionAuth(\"" + v.functionId + "\", null, \"" + v.serviceObject + "\")' ><i class='inco_lbyqlist'></i>"+v.functionName+"</span><div class='panel_box'>";
                                    }

                                    if(v.collectionId == null){
                                        html += "<a id='"+ (id + "-" +k) +"' class='fwqd_ejbox_list_sc' onclick='saveFunction(\"" + (id + "-" +k) + "\", \"" + v.functionId + "\")' ><i class='inco_sc'></i><span>收藏</span></a>";
                                    }else{
                                        html += "<a id='"+ (id + "-" +k) +"' class='fwqd_ejbox_list_sc fwqd_ejbox_list_sc_xz' onclick='cancleFunction(\"" + (id + "-" +k) + "\", \"" + v.functionId + "\", \"" + v.collectionId + "\")' ><i class='inco_sc'></i><span>收藏</span></a>";
                                    }

                                    if(type != "query"){
                                        if(!v.functionType || v.functionType == '2'){
                                            html += "<a class='fwqd_ejbox_list_sb' onclick='checkFunctionAuth(\"" + v.functionId + "\", null, \"" + v.serviceObject + "\")' ><i class='inco_sb'></i><span>申报</span></a>";
                                        }
                                        if(v.guideFlag == "1"){
                                            html += "<a class='fwqd_ejbox_list_zn' onclick='toGuide(\"" + v.functionName + "\")'><i class='inco_zn'></i><span>指南</span></a>";
                                        }
                                    }
                                    html += "</div></div>";
                                }else{
                                    html += "<div id='"+ (id + k + "-sub-panel") +"'class='panel-body_fz panel-body_fz_ej panel-heading2' data-toggle='collapse' aria-expanded='true' " +
                                        "onclick='getSubFunction(\""+(id + k + "-sub")+"\", \""+v.functionId+"\", \""+ v.functionSourceNo +"\", null, 2)' "+
                                        "data-parent='#' href='#"+(id + k + "-sub")+"'>"+
                                        "<span class='title' title='"+(v.functionName)+"' >"+v.functionName+"</span>";

                                    if(v.guideFlag == "1"){
                                        html += "<div class='panel_box'>" +
                                            "<a class='fwqd_ejbox_list_zn' onclick='toGuide(\"" + v.functionName + "\")'><i class='inco_zn'></i><span>指南</span></a>" +
                                            "</div>";
                                    }
                                    html += "</div><div id='"+(id + k + "-sub-div")+"' class='panel-collapse collapse'>"+
                                        "<div id='"+(id + k + "-sub")+"' class='panel-body panel-body_sj'></div></div>";
                                }
                            }else if(level == 2){
                                if(type == "query"){
                                    html += "<div class='panel-body_fz_sj'><span class='title' onclick='checkFunctionAuth(\"" + v.functionId + "\", null, \"" + v.serviceObject + "\")' ><i class='inco_lbyq_sj'></i>"+v.functionName+"</span><div class='panel_box'>";
                                }else{
                                    html += "<div class='panel-body_fz_sj'><span class='title' title='"+(v.functionName)+"' onclick='checkFunctionAuth(\"" + v.functionId + "\", null, \"" + v.serviceObject + "\")'></i>"+v.functionName+"</span><div class='panel_box'>";
                                }

                                if(v.collectionId == null){
                                    html += "<a id='"+ (id + "-" +k) +"' class='fwqd_ejbox_list_sc' onclick='saveFunction(\"" + (id + "-" +k) + "\", \"" + v.functionId + "\")' ><i class='inco_sc'></i><span>收藏</span></a>";
                                }else{
                                    html += "<a id='"+ (id + "-" +k) +"' class='fwqd_ejbox_list_sc fwqd_ejbox_list_sc_xz' onclick='cancleFunction(\"" + (id + "-" +k) + "\", \"" + v.functionId + "\", \"" + v.collectionId + "\")' ><i class='inco_sc'></i><span>收藏</span></a>";
                                }

                                if(type != "query"){
                                    if(!v.functionType || v.functionType == '2'){
                                        html += "<a class='fwqd_ejbox_list_sb' onclick='checkFunctionAuth(\"" + v.functionId + "\", null, \"" + v.serviceObject + "\")' ><i class='inco_sb'></i><span>申报</span></a>";
                                    }
                                    if(v.guideFlag == "1"){
                                        html += "<a class='fwqd_ejbox_list_zn' onclick='toGuide(\"" + v.functionName + "\")'><i class='inco_zn'></i><span>指南</span></a>";
                                    }
                                }
                                html += "</div></div>";
                            }
                            $("#" + id).append(html);
                        });
                    }
                    $("#" + (id + "-div")).addClass('in');
                    $("#" + (id + "-panel")).addClass('active');
                }else{

                }
            },
            error : function(jqXHR, textStatus, errorThrown) {
                returnJudgement(jqXHR);
            }
        });
    }else{
        var activeName = $("#" + (id + "-panel"))[0].className;
        if(activeName.indexOf("active") > -1){
            $("#" + (id + "-panel")).removeClass('active');
        }else{
            $("#" + (id + "-panel")).addClass('active');
        }
    }
}

/* 退出登录 */
function logOut(callback){
    getToken();
    if(token != null && token != ""){
        $.ajax({
            type : 'post',
            headers: {
                'channel-type': channel_type,
                'Content-Type': 'application/json;charset=UTF-8',
                'Access-Token': token
            },
            url : logoutUrl,
            success : function(data, textStatus, jqXHR) {
                if(data.appcode == "0"){
                    var storage = window.sessionStorage;
                    if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
                        storage.removeItem("vuex");
                    }
                    getCity();
                    parent.showMessage('退出登录成功！');

                    //清理省政务和支付宝登录信息
                    if (window.nbwd && window.nbwd.oauth) {
                        window.nbwd.oauth.clear(['alipay', 'jszwfw'], function(suc, data) {});
                    }
                }else{
                    parent.showMessage(data.msg, 'error');
                }
            },
            error : function(jqXHR, textStatus, errorThrown) {
                returnJudgement(jqXHR);
            }
        });
    }else{
        parent.showMessage('请重新登录！', 'warning');
    }
    /*if(caCertInfoInterval != null){
        clearInterval(caCertInfoInterval);
    }*/
}

function getAccessTokenWithAppId(reqData, noTokenUrl, callbackMethod, type){
    getToken();
    if(token != null && token != ""){
        $.ajax({
            type : 'post',
            headers: {
                'channel-type': channel_type,
                'Content-Type': 'application/json;charset=UTF-8',
                'Access-Token': token,
                'app-id': reqData.appId

            },
            url : getAccessTokenWithAppIdUrl,
            data: JSON.stringify(reqData),
            // async: false,
            success : function(data, textStatus, jqXHR) {
                if(data.appcode == "0"){
                    callbackMethod(data.map["Access-Token"], reqData, type);
                }else{
                    parent.showMessage(data.msg, 'error');
                }
            },
            error : function(jqXHR, textStatus, errorThrown) {
                if(jqXHR.status == 401){
                    if(type != null && type != ""){
                        window.open(noTokenUrl);
                    }else{
                        window.open(noTokenUrl, '_blank');
                    }
                }
            }
        });
    }else{
        if(type != null && type != ""){
            window.open(noTokenUrl);
        }else{
            window.open(noTokenUrl, '_blank');
        }
    }
}

/**
 * 访问事项，确认是否登录，如果未登录，直接访问地址，如果已登录，走check
 */
function gotoFunctionWithAuthCode(functionId, noLoginFunctionId){
    getToken();
    const impAppId = getImpAppId();
    if(token != null && token != ""){
        $.ajax({
            type : 'post',
            headers: {
                'channel-type': channel_type,
                'Content-Type': 'application/json;charset=UTF-8',
                'Access-Token': token,
                'app-id': impAppId

            },
            url : userInfoUrl,
            success : function(data, textStatus, jqXHR) {
                checkFunctionAuth(functionId);
            },
            error : function(jqXHR, textStatus, errorThrown) {
                if(jqXHR.status == 401){
                    checkFunctionAuth(noLoginFunctionId);
                }
            }
        });
    }else{
        checkFunctionAuth(noLoginFunctionId);
    }
}

/* 获取认证Code */
function getAuthCodeTS(accessToken, reqData, noTokenUrl, type){
    getToken();
    if(accessToken == null || accessToken == "" || accessToken == undefined){
        getToken();
        accessToken = token;
    }
    if(token != null && token != ""){
        $.ajax({
            type : 'post',
            headers: {
                'channel-type': channel_type,
                'Content-Type': 'application/json;charset=UTF-8',
                'Access-Token': accessToken,

            },
            url : queryAuthCodeUrl,
            data: JSON.stringify(reqData),
            success : function(data, textStatus, jqXHR) {
                if(data.appcode == "0"){
                    if(type != null && type != ""){
                        window.open(data.map.callbackUrl);
                    }else{
                        window.open(data.map.callbackUrl, '_blank');
                    }
                }else{
                    parent.showMessage(data.msg, 'error');
                }
            },
            error : function(jqXHR, textStatus, errorThrown) {
                if(jqXHR.status == 401){
                    if(type != null && type != ""){
                        window.open(noTokenUrl);
                    }else{
                        window.open(noTokenUrl, '_blank');
                    }
                }
            }
        });
    }else{
        if(type != null && type != ""){
            window.open(noTokenUrl);
        }else{
            window.open(noTokenUrl, '_blank');
        }
    }
}

function geturl(name) {
    var result = null;
    var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)"),
        r = window.location.search.substr(1).match(reg);
    if (r != null) result = decodeURIComponent(r[2]);
    if(result != null && result != "" && result != undefined){
        return result;
    }
}

/*
 *
 *前往评价
 * 判断是否登录，如果登录直接跳转我的办件待评价
 * 如果未登录，请先跳转登录在跳转我的办件待评价
 */
function toAccess(){
    getToken();
    if(token != null && token != ""){
        window.location.href = "../web/center/office?evaluationType=3";
    }else{
        window.location.href = "../web/login?returnUrl=" + encodeURIComponent('../web/center/office?evaluationType=3');
    }
}


/* 保存收藏 */
function saveFunction(id, functionId, type){
    getToken();
    if(token != null && token != ""){
        var formdata = new Object;
        formdata.functionId = functionId;
        $.ajax({
            type : 'post',
            headers: {
                'channel-type': channel_type,
                'Content-Type': 'application/json;charset=UTF-8',
                'Access-Token': token
            },
            data: JSON.stringify(formdata),
            url : collectionFunctionOk,
            success : function(data, textStatus, jqXHR) {
                if(data.appcode == "0"){
                    parent.showMessage(data.msg);
                    if(type == "theme"){
                        $("#" + id).attr('class','ztfw_ejbox_list_sc ztfw_ejbox_list_sc_xz');
                    }else{
                        $("#" + id).attr('class','fwqd_ejbox_list_sc fwqd_ejbox_list_sc_xz');
                    }
                    $("#" + id).attr("onclick", "cancleFunction('"+ id +"', '"+ functionId +"', '" + data.map.collectionId + "','theme')");
                }else{
                    parent.showMessage(data.msg, 'error');
                }
            },
            error : function(jqXHR, textStatus, errorThrown) {
                returnJudgement(jqXHR);
            }
        });
    }else{
        obj ={
            type:"showSweetAlert",
            close:"false",
            title:"温馨提示",
            content:"该操作需要登录",
            btn:["取消","去登录"],
            callBack2:function(){
                parent.gotoLogin();
            }
        };
        parent.showConfirmMessage(obj);
    }
}

/* 取消收藏 */
function cancleFunction(id, functionId, collectionId, type){
    getToken();
    if(token != null && token != ""){
        var formdata = new Object;
        formdata.collectionId = collectionId;
        $.ajax({
            type : 'post',
            headers: {
                'channel-type': channel_type,
                'Content-Type': 'application/json;charset=UTF-8',
                'Access-Token': token
            },
            data: JSON.stringify(formdata),
            url : collectionFunctionCancle,
            success : function(data, textStatus, jqXHR) {
                if(data.appcode == "0"){
                    parent.showMessage(data.msg);
                    if(type == "theme"){
                        $("#" + id).attr('class','ztfw_ejbox_list_sc');
                    }else{
                        $("#" + id).attr('class','fwqd_ejbox_list_sc');
                    }
                    $("#" + id).attr("onclick", "saveFunction('"+ id +"', '"+ functionId +"')");
                }else{
                    parent.showMessage(data.msg, 'error');
                }
            },
            error : function(jqXHR, textStatus, errorThrown) {
                returnJudgement(jqXHR);
            }
        });
    }else{
        parent.showMessage("请先进行登录", 'error');
    }
}

/* 获取服务清单 */
function commonRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : serviecListUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/* 获取行政许可公示List */
function xzxkGsRequest(formdata, callBack){
    if(formdata.areaCode == '329900'){
        formdata.areaCode = '329999';
    }
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : xzxkUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/* 获取行政处罚公示List */
function punishRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : punishUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}
/*获公告目录*/
function cataRequest(formdata, callBack) {
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : cataUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

//获取全国各省、市、县区行政区划
function getAreaDate(formdata, callBack){
    var url = areaUrl+"?parent="+formdata.parent;
    $.ajax({
        type : 'get',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        //data: JSON.stringify(formdata),
        url : url,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/* 获取后台请求通用 */
function getBackgroundRequestCommon(url, formdata, callBack, appId){
    getToken();
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8',
            'Access-Token': token,
            'app-id':appId
        },
        data: JSON.stringify(formdata),
        url : url,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/*仲裁公告*/
function noticeRequest(formdata, callBack){
    if(formdata.areaCode == '329900'){
        formdata.areaCode = '329999';
    }
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : noticeUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/*仲裁文书*/
function arbitrationRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : arbitrationUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/*仲裁文书下载*/
function arbitrationDownRequest(formdata){
    var url = arbitrationDownUrl+"?businessNo="+formdata.businessNo + "&matericalCode=" + formdata.matericalCode;
    window.open(url);
}

/*劳动能力再次鉴定列表*/
function ldnlzcjdListRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : ldnlzcjdListUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/*劳动能力再次鉴定详情*/
function ldnlzcjdDetailRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : ldnlzcjdDetailrl,
        success : function(data, textStatus, jqXHR) {
            console.log(data);
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/*劳动能力再次鉴定列表*/
function ldnlzcjdOldListRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : ldnlzcjdOldListUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/*职称评审公示公告*/
function zcpsgsggRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : zcpsgsggListUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });

}

/*人才落户公示*/
function rclhgsRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : rclhgsUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/*人才落户公示详情*/
function rclhgsDetailRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : rclhgsDetailUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/*职称评审附件下载*/
function zcpsDownloadFileRequest(formdata){
    var url = zcpsDownloadFileUrl+"?noticeId="+formdata.noticeId;
    window.open(url);
}

/* 人力资源业务备案公告公示List */
function rsrcRlzyRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : rcrsRlzyUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/* 送达认定公告List */
function sdggListRequest(formdata, callBack){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : sdgglbcxUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/* 送达认定公告详情 */
function sdggDetailRequest(formdata, callBack) {
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        data: JSON.stringify(formdata),
        url : sdggDetailUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

//行政区划
function areaListRequest(callBack){
    $.ajax({
        type : 'get',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        url : areaListUrl,
        success : function(data, textStatus, jqXHR) {
            callBack(data);
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}



//时间戳转换方法    date:时间戳数字
function formatDate(date) {
    var date = new Date(parseInt(date));
    var YY = date.getFullYear() + '-';
    var MM = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-';
    var DD = (date.getDate() < 10 ? '0' + (date.getDate()) : date.getDate());
    var hh = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':';
    var mm = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':';
    var ss = (date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds());
    return YY + MM + DD ;
}

/* 跳转到办事指南 */
function toGuide(affairName, code){
    if (code){
        openGuide(code,affairName);
    }else {
        var url = "guide_select.html";
        var select_w = ($(window).width() * 0.6) > 1000 ? ($(window).width() * 0.6) : 1000;
        //var select_h = ($(window).height() * 0.4)>400? ($(window).height() * 0.4):400;
        var select_h = 400;
        parent.layer.open({
            resize: false,
            maxmin: false,
            moveOut: true,
            title: '办事指南',
            shadeClose: true,
            area: [select_w + 'px', select_h + 'px'],
            type: 2,
            btn: ['确定', '取消'],
            btnAlign: 'c',
            skin: 'bszntc_box',
            content: url,
            yes: function (index) {
                var selectAreaCode = parent.window["layui-layer-iframe" + index].callbackdata();
                if (selectAreaCode.length == 6){
                    selectAreaCode = selectAreaCode+"000000";
                }
                    // 特殊处理 市转为市本级，市和政务对齐，市本级和指南对齐
                    if (selectAreaCode != "329900000000" && selectAreaCode.substring(4, 6) == "00"){
                        selectAreaCode= selectAreaCode.substring(0, 4) + "99" + selectAreaCode.substring(6);
                    }

                if (!selectAreaCode || (selectAreaCode.substring(4, 6) == "00" && selectAreaCode != "329900000000")) {
                    parent.showMessage('请选择地区！', 'warning');
                    return;
                }
                openGuide(selectAreaCode, affairName)
                parent.layer.close(index);
            }
        });
    }
}
function openGuide(selectAreaCode,affairName){
    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8',
        },
        url : inventoryGuideUrl,
        data: JSON.stringify({"areaCode":selectAreaCode,"affairName":affairName}),
        success : function(data, textStatus, jqXHR) {
            if(data.map.data){
                let res = data.map.data;
                let url = "";
                if(res.invAffairCategory == 20){
                    //公共服务
                    url = "http://www.jszwfw.gov.cn/jszwfw/publicservice/itemlist/showDetail.do?webId=1&iddept_yw_inf="+res.ywCode+"&ql_kind=20&iddept_ql_inf=" + res.ywCode.substring(0, res.ywCode.length-2);
                }else{
                    //行政权力
                    url = "http://www.jszwfw.gov.cn/jszwfw/bscx/itemlist/bszn.do?webId=1&iddept_yw_inf="+res.ywCode+"&ql_kind=01&iddept_ql_inf=" + res.ywCode.substring(0, res.ywCode.length-2);
                }
                window.open(url, '_blank');
            }else{
                parent.showMessage("未查询到办事指南", 'error');
            }
        },
        error : function(jqXHR, textStatus, errorThrown) {
            returnJudgement(jqXHR);
        }
    });
}

/* 调用日志上传 */
function uploadDataRequest(){    $.ajax({
        type : 'post',
        headers: {
            'channel-type': channel_type,
            'Content-Type': 'application/json;charset=UTF-8'
        },
        url : uploadDataUrl,
        success : function(data, textStatus, jqXHR) {

        },
        error : function(jqXHR, textStatus, errorThrown) {

        }
    });
}

var hasShowNotice = false;
var wxNoticeUtil = {
    showNotice : function(areaCode) {
        /*if(areaCode == "320200" ){//&& !wxNoticeUtil.checkNoticeRead()
            if(!hasShowNotice){
                wxNoticeUtil.toShowCityNotice("wxnotice.html", "layer-wxNotice");
            }
        }else */if(areaCode == "320300" ){
            if(!hasShowNotice){
                wxNoticeUtil.toShowCityNotice("notice/xznotice.html", "layer-wxNotice");
            }
        }else if(areaCode == "320500" ){
            if(!hasShowNotice){
                wxNoticeUtil.toShowCityNotice("notice/sznotice.html", "layer-wxNotice");
            }
        }else if(areaCode == "320700" ){
            if(!hasShowNotice){
                wxNoticeUtil.toShowCityNotice("notice/lygnotice.html", "layer-wxNotice");
            }
        }else if(areaCode == "320900" ){
            if(!hasShowNotice){
                wxNoticeUtil.toShowCityNotice("notice/ycnotice.html", "layer-wxNotice");
            }
        }else if(areaCode == "321300" ){
            if(!hasShowNotice){
                wxNoticeUtil.toShowCityNotice("notice/sqnotice.html", "layer-wxNotice");
            }
        }else if(areaCode == "329900"){
            if(!hasShowNotice){
                wxNoticeUtil.toShowCityNotice("notice/sbjnotice.html", "layer-sbjNotice");
            }
        }else{
            // if(!hasShowNotice){
            //     wxNoticeUtil.toShowCityNotice("notice/notice20241216.html", "layer-wxNotice");
            // }
        }
    },
    checkNoticeRead: function(){
        let storage = window.localStorage;
        if(storage.length > 0 && storage.vuex != null && storage.vuex != undefined){
            let vueValue = JSON.parse(storage.vuex);
            if(vueValue.wxNoticeDate != null && vueValue.wxNoticeDate != "" && vueValue.wxNoticeDate != undefined){
                return true;
            }else{
                return false;
            }
        }else{
            return false;
        }
    },
    //关闭按钮
    closeNoticeShow: function(index){
        if(index != null && index != "" && index != undefined){
            parent.layer.close(index);
        }
        //将阅读时间保存至localStorage中
        let localStorage = window.localStorage;
        if(localStorage.length > 0 && localStorage.vuex != null && localStorage.vuex != undefined){
            let vuex = JSON.parse(localStorage.vuex);
            vuex.wxNoticeDate = new Date();
            window.localStorage.setItem("vuex", JSON.stringify(vuex));
        }else{
            let obj = Object.create(null);
            obj.wxNoticeDate = new Date();
            window.localStorage.setItem("vuex", JSON.stringify(obj));
        }
    },
    toShowCityNotice: function(html, id){
        setTimeout(function (){
            var url = html;
            var w = ($(window).width() * 0.8);
            var h = (parent.document.documentElement.clientHeight - 50);
            parent.layer.open({
                id: id,
                resize: false,
                maxmin:false,
                moveOut:true,
                title: '公告',
                shadeClose: true,
                area: [w + 'px', h + 'px'],
                btn:['关闭'],
                btnAlign: 'c',
                type: 2,
                content: url,
                success: function (layero, index) {

                },btn1: function(index){
                    wxNoticeUtil.closeNoticeShow(index);
                },cancel: function(index){
                    wxNoticeUtil.closeNoticeShow(index);
                }
            });
        }, 1000);
    }
};

function huanhang(str, length){
    var result = "";
    for(var i=0,len=str.length;i<len;i++){
        result += str[i];
        if((i+1) % length == 0)
            result += "\r\n";
    }
    return result;
}
