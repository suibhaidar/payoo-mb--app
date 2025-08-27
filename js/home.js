document.getElementById('mony-btn').addEventListener('click', function(e){
    e.preventDefault()
    const accountNumber = document.getElementById('account-number').value
    const pinNumber = parseInt(document.getElementById('pin-number').value)
    const amount = parseInt(document.getElementById('amount-number').value)
    const balance = parseInt(document.getElementById('available-balance').innerText)
    const validPin = 1234

    if(accountNumber.length !==11){
        alert('Please gib me valid number')
        return;
    }
    if(pinNumber != validPin){
        alert('wrong pin number')
        return;
    }

    const newBalance = balance + amount
    document.getElementById('available-balance').innerText = newBalance
    
})


document.getElementById('add-mony-btn').addEventListener('click', function(){
    document.getElementById('cash-out-container').style.display = 'none'
    document.getElementById('add-mony-container').style.display = 'block'
})
document.getElementById('cash-out-btn').addEventListener('click', function(){
    document.getElementById('add-mony-container').style.display = 'none'
    document.getElementById('cash-out-container').style.display = 'block'
})