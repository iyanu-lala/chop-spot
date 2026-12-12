let userInfo = JSON.parse(localStorage.getItem('info')) || []
const signIn = () => {
    let email = document.getElementById("email").value
    let password = document.getElementById("password").value
    const errorMsg = document.getElementById("errorMsg")

    if (email.trim() == '' || password.trim() == '') {
        errorMsg.style.display = 'block'
        setTimeout(() => {
            errorMsg.style.display = 'none'
        }, 3000);
    } else {
        const found = userInfo.find(person => person.email === email && person.password === password)
        if(found){
            alert('Welcome ' + found.firstName)
            document.getElementById('email').value = ''
            document.getElementById('password').value = ''
        }else{
            errorMsg.innerText = 'Invalid email or password'
            errorMsg.style.display = 'block'
            setTimeout(() => {
                errorMsg.style.display = 'none'
                window.location.href = 'index2.html'
            }, 3000)
        }
     
    }
}
const displayUser = () => {
    const display = document.getElementById('display')
    display.innerHTML = ''
    for (let index = 0; index < userInfo.length; index++) {
        const element = userInfo[index]
        display.innerHTML += `
            <div class="card bg-dark w-50 mt-4 mx-auto border-sm">
                <div class="card-body">
                    <h4 class="card-title text-white text-center my-2">${index + 1}</h4>
                    <p class="card-text text-white text-center my-2">${element.email}</p>
                    <p class="card-text text-white text-center my-2">${element.password}</p>
                    <button type="button" class="btn btn-danger" onclick="removeItem(${index})">delete</button>
                </div>
            </div>`
    }
}

const removeItem = (i) => {
    let check = confirm('Are you sure you wanna delete?')
    if (check) {
        userInfo.splice(i, 1)
        localStorage.setItem('info', JSON.stringify(userInfo))
        displayUser()
    }
}

displayUser()