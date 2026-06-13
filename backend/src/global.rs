use crate::services::user::user_service::UserService;

#[doc = "Global App State"]
#[allow(unused)]
#[derive(Debug, Clone)]
pub struct AppState {
    pub user_svc: UserService,
}
