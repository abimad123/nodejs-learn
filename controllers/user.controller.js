export const getUser = (req, res) => {
  try {
  }catch (error) {
 res.status(500).json({
    success:false,
    error: `Error fetching users: ${error.message}`,
  });  
}
}

export const register = (req, res) => {
      try {
  }catch (error) {
 res.status(500).json({
    success:false,
    error: `Error registering user: ${error.message}`,
  });  
}
}

export const login = (req, res) => {
      try {
  }catch (error) {
 res.status(500).json({
    success:false,
    error: `Error logging in user: ${error.message}`,
  });  
}
}

