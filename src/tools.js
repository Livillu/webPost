const ServerUrl='http://localhost:8080/';
console.log(import.meta.url);
console.log(import.meta.env.VITE_BACKEND_URL);
//${import.meta.env.VITE_BACKEND_URL}
function formatDate(date) {
    var d = new Date(date),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear();

    if (month.length < 2) 
        month = '0' + month;
    if (day.length < 2) 
        day = '0' + day;

    return [year, month, day].join('-');
}

const GetAuthToken = async (url) => {
  let token1=localStorage.getItem('token');
  if(token1 !=null){
    let token=JSON.parse(token1);
    if( token !=null && token.expiry==formatDate(Date())){
      const response=await fetch(url,
      {
          headers: {
              'Authorization': token.token,
              'accept':'application/json',
              'content-type':'multipart/form-data',
          } ,   
      })
      const data = await response.json();
      if(data===null){
        return null
      } else{
        console.log(data)
        return data;
      }
    }
  }
}

const CheckedToken=()=>{
  let token1=localStorage.getItem('token');
  if(token1 !=null){
    let token=JSON.parse(token1);
    if( token !=null && token.expiry==formatDate(Date())){
      return true;
    } else{
      return false;
    }
  }else{
    return false;
  }
}

const PostAuthToken = async (url,formData) => {
  let token1=localStorage.getItem('token');
  if(token1 !=null){
    let token=JSON.parse(token1);
    if(token !=null && token.expiry==formatDate(Date())){
      const response = await fetch(url, {
        headers: {
          'Authorization': token.token,
          'accept':'application/json',
        } ,
        method: "POST",
        body: formData,
      })
      const data = await response.json();
      if(data===null){
        return null
      } else{
        return data;
      }
    }
  }
}

async function getAuthToken1() {
    let isok='';
    let token1=localStorage.getItem('token');
    let token=JSON.parse(token1);

    if( token !=null && token.expiry==formatDate(Date())){
        fetch(`${import.meta.env.VITE_BACKEND_URL}api/v1/login/verifytoken`,
        {
            headers: {
                'Authorization': `Bearer ${token.token}`,
                'accept':'application/json',
                'content-type':'multipart/form-data',
            } ,
            
        })
        .then(response=>response.json())
        .then(data=>{
           isok= data.userid;
        }); 
    }
    return isok;
  }
  
/*
  // 建立formData物件
  const fd = new FormData(document.querySelector('form'))
   
   // fetch post
   fetch(`${import.meta.env.VITE_BACKEND_URL}api/v1/login/login/`, {
       method: 'POST',
       body: fd,
       headers: { 'Content-Type': 'multipart/form-data' },
   })
   .then((res) => res.json())
   .then((data) => {
       console.log(data)
   })
*/
/*
fetch('https://example.com?' + new URLSearchParams({
    foo: 'value',
    bar: 2,
}).toString())
*/
export{ GetAuthToken, PostAuthToken,ServerUrl,formatDate,CheckedToken }