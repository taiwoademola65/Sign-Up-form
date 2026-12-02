// alert('connected successfully')

  //  if(!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim()){
  //   alert('Input are required')
  // }
let userInfo = JSON.parse(localStorage.getItem('info')) || []
const signUp = () =>{
  let firstName = document.getElementById('firstName').value
  let lastName = document.getElementById('lastName').value
  let email = document.getElementById('email').value
  let password = document.getElementById('password').value

  if(firstName.trim() == '' || lastName.trim() == '' || email.trim() == '' || password.trim() == ''){
    errorMsg.style.display = 'block'
    setTimeout(() => {
      errorMsg.style.display = 'none'
    }, 5000);
  }else{
    let user = {firstName, lastName, email, password }
   const found = userInfo.find(person => person.email === email)
   if(found){
    error.style.display = 'block'
    setTimeout(() => {
      error.style.display = 'none'
    }, 2000);
   }else{
     userInfo.push(user)
     localStorage.setItem('info', JSON.stringify(userInfo))
     displayUser()
  
     migrate.innerHTML = `<button class="btn-subtle bg-dark border-0 btn-dark w-100 text-white type="button" disabled>
   <span class="spinner-border" aria-hidden="true"></span>
   <span role="status">Loading…</span>
  </button>`
  
  setTimeout(() => {
   window.location.href = 'signIn.html'
  }, 5000);
   }


  }
  document.getElementById('firstName').value = ''
   document.getElementById('lastName').value = ''
    document.getElementById('email').value = ''
     document.getElementById('password').value = ''
      
}

const displayUser = () =>{
  document.getElementById('display').innerHTML = ''
  for (let index = 0; index < userInfo.length; index++) {
    const element = userInfo[index];
    document.getElementById('display').innerHTML += `
    <div class="card mt-4 w-50 bg-dark mx-auto border-sm">
  <div class="card-body">
    <h4 class="card-title text-white text-center my-2">${index + 1}</h4>
    <p class="card-text text-white text-center my-2">${element.firstName}</p>
    <p class="card-text text-white text-center my-2">${element.lastName}</p>
    <button type="button" class="btn btn-danger mx-auto d-block" onclick='removeItem()'>delete</button>
  </div>
</div>
    `
    
  }
}

const removeItem = (i)=>{
  let check = confirm('Are you sure you want to delete?')
  if (check){
    userInfo.splice(i,1)
    localStorage.setItem('info', JSON.stringify(userInfo))
    displayUser()
  }
  else{
    displayUser()
  }
}
displayUser()


