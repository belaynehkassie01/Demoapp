//import the installer service
const installerService = require('../services/installer.service');
//a function to handle the install request
async function installDirectFromApi(req, res) {
    const applicationInstalled = await installerService.installDirectFromApi(req.body);
    if (applicationInstalled) {
        const response = {
            status: 'success',
            message: 'Application installed successfully'
        };
        res.status(200).json(response);
    } else {
        const response = {
            status: 'error',
            message: 'Application already installed'
        };
        res.status(403).json(response);
    }
}

//export the installer controller
module.exports = { installDirectFromApi };