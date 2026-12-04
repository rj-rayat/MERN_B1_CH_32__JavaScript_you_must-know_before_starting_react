// const value = undefined;

// if (!value)
// {
//     console.log(false);
// }
// else
// {
//     console.log(true)
// }

const isActive = false;

const showUser = () => console.log("Active");
const hideUser = () => console.log("Inactive");

// if (isActive)
// {
//     showUser();
// }
// else
// {
//     hideUser();
// }

// isActive ? showUser() : hideUser();

isActive &&  showUser();
isActive || hideUser();