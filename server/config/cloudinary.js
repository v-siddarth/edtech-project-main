const cloudinary = require("cloudinary").v2; //! Cloudinary is being required

const CLOUD_NAME= process.env.CLOUD_NAME || 'ds4g20fnd'
const API_KEY=process.env.API_KEY || '325415316724686'
const API_SECRET=process.env.API_SECRET || 'frW5xFQm8P-8sXhoZdlD0R-LRTE'

exports.cloudinaryConnect = () => {
	try {
		cloudinary.config({
			//!    ########   Configuring the Cloudinary to Upload MEDIA ########
			cloud_name: CLOUD_NAME,
			api_key: API_KEY,
			api_secret: API_SECRET,
		});
	} catch (error) {
		console.log(error);
	}
};
