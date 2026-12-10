/*****登录判定机制*****/
 var sendCaptchaBtn = document.getElementById('sendCaptchaBtn');
 var countdown = 10;
 var countdownTimeout = null;
 /*****验证表单的用户名和密码输入是否符合要求*****/
 function validateForm() {
	var usernameInput = document.getElementById('username');
   var passwordInput = document.getElementById('password');
   var Pattern =  /^[a-zA-Z0-9]+$/;
    var Pattern2 = /^\d+$/;
   if (!Pattern2.test(usernameInput.value)||usernameInput.value.length != 11) {
     alert('手机号码必须全为数字并且为11位！');
     return false;
   }
   if (passwordInput.value.length < 8) {
     alert('密码长度必须至少为8位');
     return false;
   }

   if (!Pattern.test(passwordInput.value)) {
     alert('密码必须只能包含数字和字母！');
     return false;
   }
   
   alert('登录成功');
   return true;
 }
 /*****发送验证码*****/
 function sendCaptcha() {
   if (sendCaptchaBtn.classList.contains('disabled')) {
     return;
   }
   	var usernameInput = document.getElementById('username');
	   var Pattern = /^\d+$/;
 if (!Pattern.test(usernameInput.value)||usernameInput.value.length != 11) {
   alert('手机号码必须全为数字并且为11位！');
   return false;
 }
   alert('验证码发送成功');
   sendCaptchaBtn.classList.add('disabled');
   sendCaptchaBtn.disabled = true;
   countdown = 10;
   countdownTimeout = setInterval(updateCountdown, 1000);
   updateCountdown();
 }
 /*****更新倒计时时间*****/
 function updateCountdown() {
   if (countdown === 0) {
     clearInterval(countdownTimeout);
     sendCaptchaBtn.classList.remove('disabled');
     sendCaptchaBtn.disabled = false;
     sendCaptchaBtn.innerHTML = '发送验证码';
   } else {
     sendCaptchaBtn.innerHTML = '重新发送 (' + countdown + 's)';
     countdown--;
   }
 }
 
/*****数字时间*****/
 var d = new Date()
 var nhour = d.getHours(), nminute = d.getMinutes(), nsecond = d.getSeconds();
 /*****更新时间*****/
 function update(){
 	nsecond++;
 	if(nsecond==60){
 		nsecond = 0;
 		nminute++;
 	}
 	if(nminute==60){
 		nminute = 0;
 		nhour++;
 	}
 	if(nhour==24){
 		nhour = 0;
 		if(nsecond==0) window.location.reload();
 	}
 	document.getElementById("shijian").innerHTML = zero(nhour)+':'+zero(nminute)+':'+zero(nsecond);
 }
 function zero(n){
 	if(n<10) n="0"+n;
 	return n;
 }
 update();
 setInterval("update()",1000);