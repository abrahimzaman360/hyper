use actix_web::middleware::Logger;
use actix_web::{App, HttpServer, web};
use anyhow::Ok;
use surrealdb::Surreal;
use surrealdb::engine::remote::ws::Ws;
use surrealdb::opt::auth::Root;
use tracing::info;

mod dtos;
mod global;
mod models;
mod routes;
mod services;
mod utils;

use global::AppState;
use routes::user::user_routes::user_routes;

use crate::services::user::user_service::UserService;

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    tracing_subscriber::fmt::init();

    info!("Connecting Surreal DB...");
    let db = Surreal::new::<Ws>("localhost:8000")
        .await
        .expect("Failed to connect");

    db.signin(Root {
        username: "root".to_string(),
        password: "secret".to_string(),
    })
    .await
    .expect("There is must be accurate creds.");
    db.use_ns("main")
        .use_db("main")
        .await
        .expect("Failed to select namespace/db");

    info!("Connected with Surreal DB...");

    let user_svc = UserService::new(db.clone());
    let state = web::Data::new(AppState { user_svc });

    HttpServer::new(move || {
        App::new()
            .wrap(Logger::default())
            .app_data(state.clone())
            .configure(user_routes)
    })
    .bind(("127.0.0.1", 8080))?
    .workers(2)
    .run()
    .await?;

    Ok(())
}
