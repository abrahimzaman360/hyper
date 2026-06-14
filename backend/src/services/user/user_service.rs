use anyhow::Ok;
use chrono::Utc;
use surrealdb::{
    Surreal,
    engine::remote::ws::Client,
    types::{ToSql, Value},
};
use tracing::info;

use crate::{
    dtos::user::{CreateUserRequest, CreateUserResponse},
    models::user::User,
    utils::{crypto::hash_password, error::UserError},
};

#[allow(unused)]
#[doc = "Main UserService"]
#[derive(Debug, Clone)]
pub struct UserService {
    db: Surreal<Client>,
}

#[allow(dead_code)]
impl UserService {
    pub fn new(db: Surreal<Client>) -> Self {
        Self { db }
    }

    pub async fn get_user_svc(&self) -> anyhow::Result<()> {
        // Goal:
        // Return Current User (when we reach Auth, IA);

        info!("User is here");

        Ok(())
    }

    pub async fn create_user_svc(
        &self,
        payload: &CreateUserRequest,
    ) -> anyhow::Result<CreateUserResponse> {
        // Check User already exists:
        let user_exists: Vec<Value> = self
            .db
            .query("SELECT * FROM users WHERE email = $email LIMIT 1")
            .bind(("email", payload.email.as_str()))
            .await?
            .take(0)?;

        if !user_exists.is_empty() {
            return Err(UserError::AlreadyRegistered {
                email: payload.email.clone(),
            }
            .into());
        }

        let hashed = hash_password(&payload.password).unwrap();

        let model_user = User {
            id: None,
            name: payload.name.clone(),
            email: payload.email.clone(),
            password_hash: hashed,
            created_at: Some(Utc::now()),
            updated_at: None,
        };

        let user: Option<User> =
            self.db
                .create("users")
                .content(model_user)
                .await
                .map_err(|_| UserError::RegisterFailed {
                    reason: "DB error during user creation".to_string(),
                })?;

        let user = user.ok_or(UserError::RegisterFailed {
            reason: "User not returned from DB".to_string(),
        })?;

        Ok(CreateUserResponse {
            id: user.id.unwrap().to_sql(), // adjust based on your DB type
            name: user.name,
            email: user.email,
            message: "User created successfully".to_string(),
        })
    }
}
