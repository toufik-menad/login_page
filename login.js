function getFirstName (){
    let firstNameData = document.getElementById("firstName").value
    console.log(firstNameData)
} 
function getLastName (){
    let lastNameData = document.getElementById("lastName").value
    console.log(lastNameData)
}
function getEmail (){
    let emailData = document.getElementById("email").value
    console.log(emailData)
}
function getEmailCheck(){
    let emailChackData = document.getElementById("emailCheck").value
    console.log(emailChackData)
}
function getPassword() {
    let passWordData = document.getElementById("passWord").value
    console.log(passWordData)
}
function getDate(){
    let birthData = document.getElementById("dateOfBirth").value
    console.log(birthData)
}
function celearForm () {
    
    document.getElementById("firstName").value=''
    document.getElementById("lastName").value=''
     document.getElementById("email").value=''
     document.getElementById("emailCheck").value=''
      document.getElementById("passWord").value=''
       document.getElementById("dateOfBirth").value=''
      
}
