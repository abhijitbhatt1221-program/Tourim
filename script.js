function showMessage(){
alert("Welcome to TurimExplorer! Start planning your dream trip.");
}
function bookTour(tourName){
alert("You selected the " + tourName + " package. Our team will contact you soon!");
}
function submitForm(event){
event.preventDefault();
alert("Thank you! Your message has been sent.");
}