use crate::{dtos::user::CreateUserRequest, global::AppState};
use actix_web::{
    HttpResponse, get,
    web::{self, Data, Json, ServiceConfig},
};
use tracing::error;
use validator::Validate;

#[doc = "# Get current user.\n This GET method let's you return current user, if logged in;"]
#[tracing::instrument]
#[get("/me")]
async fn get_user(state: Data<AppState>) -> HttpResponse {
    let user = state.user_svc.get_user().await;
    match user {
        Ok(user) => HttpResponse::Ok().json(user),
        Err(e) => {
            error!("Route error: {:?}", e);
            HttpResponse::InternalServerError().body("Internal Server Error")
        }
    }
}

#[tracing::instrument]
#[get("/register")]
async fn create_user(state: Data<AppState>, payload: Json<CreateUserRequest>) -> HttpResponse {
    if let Err(errors) = payload.validate() {
        return HttpResponse::BadRequest().json(errors);
    }

    let user = state.user_svc.create_user().await;
    match user {
        Ok(user) => HttpResponse::Ok().json(user),
        Err(e) => {
            error!("Route error: {:?}", e);
            HttpResponse::InternalServerError().body("Internal Server Error")
        }
    }
}

pub fn user_routes(cfg: &mut ServiceConfig) {
    cfg.service(web::scope("/users").service(get_user));
}
