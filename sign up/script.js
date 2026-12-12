let userInfo = JSON.parse(localStorage.getItem('info')) || []
if (!Array.isArray(userInfo)) {
    userInfo = []
}
const checkEmail = () => {
    let email = document.getElementById("email").value
    const errorMsg = document.getElementById("errorMsg")
    const found = userInfo.find(person => person.email.toLowerCase() === email.toLowerCase())

    if (found) {
        errorMsg.innerText = 'User already exists'
        errorMsg.style.display = 'block'
    } else {
        errorMsg.style.display = 'none'
    }
}
const signUp = () => {
    let firstName = document.getElementById("firstName").value
    let lastName = document.getElementById("lastName").value
    let email = document.getElementById("email").value
    let password = document.getElementById("password").value
    const errorMsg = document.getElementById("errorMsg")

    if (firstName.trim() == '' || lastName.trim() == '' || email.trim() == '' || password.trim() == '') {
        errorMsg.innerText = 'All input required'
        errorMsg.style.display = 'block'
        setTimeout(() => {
            errorMsg.style.display = 'none'
        }, 5000)
    } else {
        let user = { firstName, lastName, email, password }

        const found = userInfo.find(person => person.email === email)

        if (found) {
            errorMsg.innerText = 'Email already exists'
            errorMsg.style.display = 'block'
            setTimeout(() => {
                errorMsg.style.display = 'none'
            }, 2000)
        } else {
            userInfo.push(user)
            localStorage.setItem('info', JSON.stringify(userInfo))
            displayUser()

            document.getElementById('firstName').value = ''
            document.getElementById('lastName').value = ''
            document.getElementById('email').value = ''
            document.getElementById('password').value = ''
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
                    <p class="card-text text-white text-center my-2">${element.firstName}</p>
                    <p class="card-text text-white text-center my-2">${element.lastName}</p>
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