use crate::dtos::user::CreateUserRequest;
use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use surrealdb::types::{RecordId, SurrealValue};

#[derive(SurrealValue, Debug, Serialize, Deserialize, Clone)]
pub struct User {
    pub id: Option<RecordId>, // SurrealDB record ID (users:xxx)

    pub name: String,
    pub email: String,

    pub password_hash: String,

    pub created_at: Option<DateTime<Utc>>,
    pub updated_at: Option<DateTime<Utc>>,
}

impl From<CreateUserRequest> for User {
    fn from(req: CreateUserRequest) -> Self {
        Self {
            id: None,
            name: req.name,
            email: req.email,
            password_hash: String::new(), // set in service
            created_at: None,
            updated_at: None,
        }
    }
}
