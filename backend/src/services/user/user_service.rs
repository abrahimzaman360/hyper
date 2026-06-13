use surrealdb::{Surreal, engine::remote::ws::Client};
use tracing::info;

use crate::{models::user::User, utils::error::UserError};

#[allow(unused)]
#[doc = "Main UserService"]
#[derive(Debug, Clone)]
pub struct UserService {
    db: Surreal<Client>,
}

impl UserService {
    pub fn new(db: Surreal<Client>) -> Self {
        Self { db }
    }

    pub async fn get_user(&self) -> anyhow::Result<User> {
        // Goal:
        // Return Current User (when we reach Auth, IA);
        let user = User {
            id: 1,
            name: "Ibrahim".to_string(),
            email: "AbrahimZaman3@gmail.com".to_string(),
        };

        info!("User is here");

        Ok(user)
    }

    pub async fn create_user(&self) -> anyhow::Result<(), UserError> {
        Err(UserError::RegisterFailed {
            reason: "Something is hidden".to_string(),
        })
    }
}
