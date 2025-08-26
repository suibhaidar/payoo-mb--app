document.getElementById('loging-btn')
.addEventListener('click', function(e){
    e.preventDefault()

    const mobile = 12345678910
    const pin = 1234

    const mobileNumber = document.getElementById('number').value
    const mobileNumberValue = parseInt(mobileNumber)

    const pinNumber = document.getElementById('pin').value
    const pinNumberValue = parseInt(pinNumber)
    console.log(pinNumberValue, mobileNumberValue)

    if(mobileNumberValue === mobile && pinNumberValue === pin){
        window.location.href = "./home.html";

    }
    else{
        alert("invalid")
    }
})