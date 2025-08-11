import UserModel from "../models/user.model";

class UserService {
	constructor(db) {
		this.userModel = new UserModel(db);
	}

	
}

export default UserService;