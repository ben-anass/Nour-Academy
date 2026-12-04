const nomInput = document.querySelector('#nom')
const resultat = document.querySelector('#resultat')
const btn = document.querySelector('#btn')


btn.addEventListener('click', () => {
    const valeur = nomInput.value.trim();

    if (valeur !== '') {
        const nouveauP = document.createElement('p');
        nouveauP.textContent = valeur ;
        resultat.appendChild(nouveauP);
        nomInput.valeur = '';
    }
});