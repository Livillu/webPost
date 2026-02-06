<template>
	<div style="widows: 100%;margin-top: 50px;">
		<w-flex justify-center>
			<w-card title="系統登入" style="width: 300px">
				<table>
			      	<tr>
			      		<td height="60" >
			      			帳號：
			      		</td>
			      		<td height="60" >
			      			<w-input v-model="form.user"></w-input>
			      		</td>
			      	</tr>
			      	<tr>
			      		<td height="60" >
			      			密碼：
			      		</td>
			      		<td height="60" >
			      			<w-input v-model="form.pwd" type="password"></w-input>
			      		</td>
			      	</tr>
			      	<tr>
			      		<td colspan="2" style="text-align: center;">
			      			<w-button @click="login()">登入</w-button>	
			      		</td>
			      	</tr>
		      	</table>
			</w-card>	
		</w-flex>		   
	</div>
</template>

<script setup>
	import { reactive } from "vue"
	import { ServerUrl, formatDate } from '@/tools.js'
	import { useRouter } from 'vue-router';

	const form=reactive({user:'',pwd:'',});
	const router = useRouter();
	
	const login=async ()=>{
		const formData = new FormData();
	  	formData.append("username", form.user);
	  	formData.append("password", form.pwd);
	  	if(form.user !=='' && form.pwd !==''){  	
		    router.push('/home');
		}
	}
	/*
	const login=async ()=>{
		const formData = new FormData();
	  	formData.append("username", form.user);
	  	formData.append("password", form.pwd);
	  	if(form.user !=='' && form.pwd !==''){
		  	const response = await fetch(`${ServerUrl}user/login`, {
		    	method: "POST",
		    	body: formData,
		  	});
		  	const data=await response.json();
		  	console.log(data);

		  	//token註冊本機
		    if(data.token !=null && data.msg=='OK'){
		      const date=formatDate(new Date());
		      var token={
		        token:data.token,
		        expiry:date,
		      }
		      //json to string
		      const token1=JSON.stringify(token);
		      console.log(token1);
		      localStorage.setItem('token', token1);
		      router.push('/home');
		    }
		}
	}
	*/
</script>