CREATE TABLE users (
    id uuid NOT NULL PRIMARY KEY,
    username varchar(20) NOT NULL,
    email varchar(255) NOT NULL,
    password varchar(60) NOT NULL,
    role varchar(20) NOT NULL DEFAULT 'USER',
    social_login boolean DEFAULT false,
    demo_user boolean DEFAULT false,
    created_at timestamp
);

create table polls(
    id uuid primary key not null,
    question varchar(100) not null,
    created_at timestamp not null,
    expires_at timestamp not null,
    user_id uuid not null,
    visibility varchar(8) not null,

    constraint fk_user foreign key (user_id) references "users"(id) on delete cascade
);

create table options(
    id bigserial primary key not null,
    text varchar(60) not null,
    poll_id uuid not null,

    constraint fk_poll foreign key (poll_id) references "polls"(id) on delete cascade
);

create table votes(
    id bigserial primary key not null,
    user_id uuid not null,
    option_id bigint not null,
    voted_at timestamp with time zone not null,

    constraint fk_user foreign key (user_id) references "users"(id) on delete cascade,
    constraint fk_option foreign key (option_id) references "options"(id) on delete cascade
);

create table clients(
    id uuid not null primary key,
    client_id varchar(50) not null,
    client_secret varchar(100) not null,
    redirect_uri varchar(150) not null,
    scope varchar(50) not null
);

-- Client padrão para teste
INSERT INTO clients(id, client_id, client_secret, redirect_uri, scope)
VALUES(
    gen_random_uuid(),
    'enquete-client',
    'client-secret-teste',
    'http://localhost:8080/authorized',
    'ADMIN'
);