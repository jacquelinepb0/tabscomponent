const pedidosButton = document.getElementById('pedidos-button')


pedidosButton.addEventListener('click', event => {
    const currentButton = event.target;
    const activeButton = document.querySelector('button.active');
    activeButton.classList.remove('active');

    const activeTab = document.getElementById(activeButton.dataset.tab);
    activeTab.classList.remove('active');

   currentButton.classList.add('active');
   const currentTab = document.getElementById(currentButton.dataset.tab);
   currentTab.classList.add("active");
});

const configsButton = document.getElementById('configs-button');


configsButton.addEventListener('click', event => {
const configsCurrent = event.target;
const activeButton = document.querySelector("button.active");
activeButton.classList.remove('active');

const activeTab2 = document.getElementById(activeButton.dataset.tab);
activeTab2.classList.remove('active')

configsCurrent.classList.add("active");

const configsTab = document.getElementById(configsCurrent.dataset.tab);
configsTab.classList.add('active');

})



const perfil = document.getElementById("perfil-button");

perfil.addEventListener("click", (event) => {
  const currentButton = event.target;
  const activeButton = document.querySelector("button.active");
  activeButton.classList.remove("active");

  const activeTab = document.getElementById(activeButton.dataset.tab);
  activeTab.classList.remove("active");

  currentButton.classList.add("active");
  const currentTab = document.getElementById(currentButton.dataset.tab);
  currentTab.classList.add("active");
});
