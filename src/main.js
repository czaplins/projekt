import './style.css'
import dayjs from 'dayjs'

const dialog = document.getElementById('result-dialog');
const dialogContent = document.getElementById('dialog-content');
const closeDialogBtn = document.getElementById('close-button');

const datePicker = document.getElementById("birthdateF");
datePicker.addEventListener('submit', function(event){
  event.preventDefault();
  const dateGiven = document.getElementById('birthdate').value;
  const birthDate = dayjs(dateGiven);
  const dateNow = dayjs().startOf('day');
  const diffDays = dateNow.diff(birthDate,'days');
  let nextBirthday = birthDate.year(dateNow.year());
  if (nextBirthday.isBefore(dateNow, 'day')) {
    nextBirthday = nextBirthday.add(1, 'year');
  }
  const daysToNext = nextBirthday.diff(dateNow, 'days');
  const weeksToNext = Math.floor(daysToNext / 7);
  const isBirthday = birthDate.format('DD/MM') === dateNow.format('DD/MM');
  if(isBirthday){
    dialogContent.textContent = `Od twoich urodzin minęło ${diffDays} dni. Wszystkiego najlepszego!`;
  }
  else{
    if(weeksToNext === 0){
    dialogContent.textContent = `Od twojej daty urodzenia minęło ${diffDays} dni. Masz urodziny w tym tygodniu.`; }
  else{
  dialogContent.textContent = `Od twojej daty urodzenia minęło ${diffDays} dni. Do następnych urodzin pozostało tyle pełnych tygodni: ${weeksToNext}.`; }
  }
dialog.showModal();
});
closeDialogBtn.addEventListener('click', () =>{
  dialog.close();
});