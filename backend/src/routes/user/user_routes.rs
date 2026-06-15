use crate::{dtos::user::CreateUserRequest, global::AppState};
use actix_web::{
    HttpResponse, guard, post,
    web::{self, Data, Json, ServiceConfig},
};
use tracing::{error, info};
use validator::Validate;

// #[doc = "# Get current user.\n This GET method let's you return current user, if logged in;"]
// #[tracing::instrument]
// #[get("/me")]
// async fn get_user(state: Data<AppState>) -> HttpResponse {
//     let user = state.user_svc.get_user().await;
//     match user {
//         Ok(user) => HttpResponse::Ok().json(user),
//         Err(e) => {
//             error!("Route error: {:?}", e);
//             HttpResponse::InternalServerError().body("Internal Server Error")
//         }
//     }
// }

#[tracing::instrument]
#[post("/create")]
async fn create_user_handler(
    state: Data<AppState>,
    payload: Json<CreateUserRequest>,
) -> HttpResponse {
    if let Err(errors) = payload.validate() {
        return HttpResponse::BadRequest().json(errors);
    }

    let res = state.user_svc.create_user_svc(&payload).await;
    match res {
        Ok(r) => HttpResponse::Ok().json(r),
        Err(e) => {
            error!("Route error: {:?}", e);
            HttpResponse::InternalServerError().body("Internal Server Error")
        }
    }
}

pub fn user_routes(cfg: &mut ServiceConfig) {
    cfg.service(
        web::scope("/users")
            .guard(guard::Any(guard::Post()))
            .guard(guard::fn_guard(|ctx| {
                if let Some(val) = ctx.head().headers().get("x-guard-key") {
                    if let Ok(val) = val.to_str() {
                        info!("{}", val);
                        return true;
                    }
                }

                false
            }))
            .service(create_user_handler),
    );
}
