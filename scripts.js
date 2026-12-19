document.getElementById('order-form').addEventListener('submit', function(event){
    event.preventDefault();
    document.getElementById('form-message').textContent = 'Thank you! However, as this isn\'t a real website no inquiry was sent';
});