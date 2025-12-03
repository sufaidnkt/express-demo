
const swaggerDocument = {
    openapi: '3.0.0',
    info : {
        title : "Express Demo API",
        version : "1.0.0",
        description : "API documentation for Express Demo Application"
    },
    servers : [
        {
            url : "http://localhost:3000",
            description : "Local server"
        }
    ],
    paths : {
        "/users/register" : {
            post : {
                tags : ["Users"],
                summary : "Register a new user",
                requestBody : {
                    required : true,
                    content : {
                        "application/json" : {
                            schema : {
                                type : "object",
                                properties : {
                                    name : {type : "string"},
                                    email : {type : "string", format: "email"},
                                    password : {type : "string"}
                                },
                                required : ["name", "email", "password"]
                            }
                        }
                    }
                },
                responses : {
                    201 : {
                        description : "User registered successfully"
                    },
                    400 : {
                        description : "Bad Request"
                    }
                }
            }
        },
        "/users/login" : {
            post : {
                tags : ["Users"],
                summary : "Login a user",
                requestBody : {
                    required : true,
                    content : {
                        "application/json" : {
                            schema : {
                                type : "object",
                                properties : {
                                    email : {type : "string", format: "email"},
                                    password : {type : "string"}
                                },
                                required : ["email", "password"]
                            }
                        }
                    }
                },
                responses : {
                    200 : {
                        description : "User logged in successfully"
                    },
                    400 : {
                        description : "Bad Request"
                    }
                }
            }
        },
        "/users/me" : {
            get : {
                tags : ["Users"],
                summary : "Get current user profile",
                responses : {
                    200 : {
                        description : "User profile fetched successfully"
                    },
                    401 : {
                        description : "Unauthorized"
                    }
                }
            }
        }
    }
};

module.exports = swaggerDocument;