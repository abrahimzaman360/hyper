use actix_web::{HttpResponse, ResponseError};
use thiserror::Error;

#[allow(unused)]
#[derive(Debug, Error)]
pub enum UserError {
    #[error("User not found: {user_id}")]
    NotFound { user_id: String },

    #[error("Login failed for email: {email}")]
    LoginFailed { email: String },

    #[error("User already registered: {email}")]
    AlreadyRegistered { email: String },

    #[error("User already logged in")]
    AlreadyLoggedIn,

    #[error("Registration failed: {reason}")]
    RegisterFailed { reason: String },
}

impl ResponseError for UserError {
    fn error_response(&self) -> HttpResponse {
        match self {
            UserError::NotFound { .. } => HttpResponse::NotFound().json(self.to_string()),
            UserError::LoginFailed { .. } => HttpResponse::Unauthorized().json(self.to_string()),
            UserError::AlreadyRegistered { .. } => HttpResponse::Conflict().json(self.to_string()),
            _ => HttpResponse::BadRequest().json(self.to_string()),
        }
    }
}
