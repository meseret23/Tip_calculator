const button = document.querySelector(".btn");

button.addEventListener('click', () => {
     const input1 = Number(document.querySelector(".input1").value);
        const input2 = Number(document.querySelector(".input2").value);
    
        const totalElem = document.querySelector('.total');

        const total = input1 + (input1 * input2 / 100);

        totalElem.textContent = total;
      
     
});
