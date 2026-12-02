
let userInfo = JSON.parse(localStorage.getItem('info')) || []
const logIn = () =>{
  let email = document.getElementById('email').value
  let password = document.getElementById('password').value

  if(email.trim() == '' || password.trim() == ''){
    errorMsg.style.display = 'block'
    setTimeout(() => {
      errorMsg.style.display = 'none'
    }, 5000);
  }else{
    let user = {email, password }
    userInfo.push(user)
    localStorage.setItem('info', JSON.stringify(userInfo))
    displayUser()

  }
    document.getElementById('email').value = ''
     document.getElementById('password').value = ''
      
}

// const displayUser = () =>{
//   document.getElementById('display').innerHTML = ''
//   for (let index = 0; index < userInfo.length; index++) {
//     const element = userInfo[index];
//     document.getElementById('display').innerHTML += `
//     <div class="card mt-4 w-50 bg-dark mx-auto border-sm">
//   <div class="card-body">
//     <h4 class="card-title text-white text-center my-2">${index + 1}</h4>
//     <p class="card-text text-white text-center my-2">${element.firstName}</p>
//     <p class="card-text text-white text-center my-2">${element.lastName}</p>
//     <button type="button" class="btn btn-danger mx-auto d-block" onclick='removeItem()'>delete</button>
//   </div>
// </div>
//     `
    
//   }
// }




