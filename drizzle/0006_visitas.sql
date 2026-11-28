CREATE TABLE "visita" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"fecha" timestamp with time zone DEFAULT now() NOT NULL,
	"ruta" varchar(200) NOT NULL,
	"referente" varchar(120),
	"fuente" varchar(60),
	"medio" varchar(60),
	"campana" varchar(80),
	"contenido" varchar(80),
	"visitante" char(16) NOT NULL,
	"movil" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE INDEX "visita_fecha_ix" ON "visita" USING btree ("fecha");