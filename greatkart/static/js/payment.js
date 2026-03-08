
function makePayment() {
    const pay = new payment();

    pay.newTransaction({
        key: 'pk_test_XXXXXXXXXXXXXXXXXXX',
        email: '{{ order.email }}',
        amount: '{{ grand_total }} * 100',
        currency: "USD",
        ref: ''+Math.floor((Math.random() * 1000000000) + 1),
        onSuccess: (transaction) => {
            console.log(transaction)
        },
        onClose: function(){
            alert('Window closed.');
        },
        callback: function(response){
            let message = 'Payment complete Reference: ' + response.reference;
            alert(message);
        }
    });
}