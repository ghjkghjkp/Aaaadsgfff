
document.querySelector('form').onsubmit = function(event) {
    event.preventDefault();
    let form = event.target;
    console.log(form['name'].value);
    console.log(form['message'].value);
    let message = form['name'].value;
    message += ": " + form['message'].value;
    let newBlock = document.createElement('p');
    newBlock.innerText = message;
    document.querySelector('body').appendChild(newBlock);
}