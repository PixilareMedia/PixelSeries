//Create all of the variables for the needed elements.
let CustomItemsAll: HTMLDivElement;
let ServerUtilities: HTMLDivElement;
let ServerFood: HTMLDivElement;
let ServerDrinks: HTMLDivElement;
let ServerWildMusicDiscs: HTMLDivElement;
let ServerMiscellaneous: HTMLDivElement;
let ServerPotions: HTMLDivElement;
let zackman1291Miniatures: HTMLDivElement;
let zackman1291Toys: HTMLDivElement;
let EggyLaddWeapons: HTMLDivElement;
let ServerUtilitiesButton: HTMLButtonElement;
let ServerFoodButton: HTMLButtonElement;
let ServerDrinksButton: HTMLButtonElement;
let ServerWildMusicDiscsButton: HTMLButtonElement;
let ServerMiscellaneousButton: HTMLButtonElement;
let ServerPotionsButton: HTMLButtonElement;
let zackman1291MiniaturesButton: HTMLButtonElement;
let zackman1291ToysButton: HTMLButtonElement;
let EggyLaddWeaponsButton: HTMLButtonElement;

//The initialization function.
function customItemsSetup() {
  //Get all of the Panels for each grouping of Custom Items/Features.
  CustomItemsAll = document.getElementById("AllCustomItems") as HTMLDivElement;
  ServerUtilities = document.getElementById("ServerUtilities") as HTMLDivElement;
  ServerFood = document.getElementById("ServerFood") as HTMLDivElement;
  ServerDrinks = document.getElementById("ServerDrinks") as HTMLDivElement;
  ServerWildMusicDiscs = document.getElementById("ServerWildMusicDiscs") as HTMLDivElement;
  ServerMiscellaneous = document.getElementById("ServerMiscellaneous") as HTMLDivElement;
  ServerPotions = document.getElementById("ServerPotions") as HTMLDivElement;
  zackman1291Miniatures = document.getElementById("zackman1291Miniatures") as HTMLDivElement;
  zackman1291Toys = document.getElementById("zackman1291Toys") as HTMLDivElement;
  EggyLaddWeapons = document.getElementById("EggyLaddWeapons") as HTMLDivElement;

  //Get all of the Buttons for each grouping of Custom Items/Features.
  ServerUtilitiesButton = document.getElementById("ServerUtilitiesButton") as HTMLButtonElement;
  ServerUtilitiesButton.onclick = () => {
    openClose(ServerUtilities);
  }
  ServerFoodButton = document.getElementById("ServerFoodButton") as HTMLButtonElement;
  ServerFoodButton.onclick = () => {
    openClose(ServerFood);
  }
  ServerDrinksButton = document.getElementById("ServerDrinksButton") as HTMLButtonElement;
  ServerDrinksButton.onclick = () => {
    openClose(ServerDrinks);
  }
  ServerWildMusicDiscsButton = document.getElementById("ServerWildMusicDiscsButton") as HTMLButtonElement;
  ServerWildMusicDiscsButton.onclick = () => {
    openClose(ServerWildMusicDiscs);
  }
  ServerMiscellaneousButton = document.getElementById("ServerMiscellaneousButton") as HTMLButtonElement;
  ServerMiscellaneousButton.onclick = () => {
    openClose(ServerMiscellaneous);
  }
  ServerPotionsButton = document.getElementById("ServerPotionsButton") as HTMLButtonElement;
  ServerPotionsButton.onclick = () => {
    openClose(ServerPotions);
  }
  zackman1291MiniaturesButton = document.getElementById("zackman1291MiniaturesButton") as HTMLButtonElement;
  zackman1291MiniaturesButton.onclick = () => {
    openClose(zackman1291Miniatures);
  }
  zackman1291ToysButton = document.getElementById("zackman1291ToysButton") as HTMLButtonElement;
  zackman1291ToysButton.onclick = () => {
    openClose(zackman1291Toys);
  }
  EggyLaddWeaponsButton = document.getElementById("EggyLaddWeaponsButton") as HTMLButtonElement;
  EggyLaddWeaponsButton.onclick = () => {
    openClose(EggyLaddWeapons);
  }

  startUp();
}

function startUp() {
  hideBlocks();
  ServerMiscellaneous.style.display = "block";
  anchorCheck();
}

function hideBlocks() {
  CustomItemsAll.style.display = "none";
  ServerUtilities.style.display = "none";
  ServerFood.style.display = "none";
  ServerDrinks.style.display = "none";
  ServerWildMusicDiscs.style.display = "none";
  ServerMiscellaneous.style.display = "none";
  ServerPotions.style.display = "none";
  zackman1291Miniatures.style.display = "none";
  zackman1291Toys.style.display = "none";
  EggyLaddWeapons.style.display = "none";
}

function openClose(panel: HTMLDivElement) {
  hideBlocks();
  if (panel.style.display === "none") {
    panel.style.display = "block";
  } else {
    panel.style.display = "none";
  }
}

function anchorCheck() {
  let lhash = location.hash.toLocaleLowerCase();
  let hash = lhash.replace("#", "");

  if (!hash) {
    openClose(ServerMiscellaneous);
  } else {
    switch(hash) {
      case "server-utilities":
        openClose(ServerUtilities);
        break;
      case "server-food":
        openClose(ServerFood);
        break;
      case "server-drinks":
        openClose(ServerDrinks);
        break;
      case "server-wild-music-discs":
        openClose(ServerWildMusicDiscs);
        break;
      case "server-miscellaneous":
        openClose(ServerMiscellaneous);
        break;
      case "server-potions":
        openClose(ServerPotions);
        break;
      case "zackman1291-miniatures":
        openClose(zackman1291Miniatures);
        break;
      case "zackman1291-toys":
        openClose(zackman1291Toys);
        break;
      case "eggyladd-weapons":
        openClose(EggyLaddWeapons);
        break;
      case "all":
        openClose(CustomItemsAll);
        break;
      default:
        openClose(ServerUtilities);
    }
  }
}

export { customItemsSetup }
