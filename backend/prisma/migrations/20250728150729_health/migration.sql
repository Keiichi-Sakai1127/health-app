-- CreateTable
CREATE TABLE "user" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "sex" INTEGER NOT NULL,
    "birthday" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "body_record" (
    "user_id" INTEGER NOT NULL,
    "id" INTEGER NOT NULL,
    "weight" DECIMAL(65,30) NOT NULL,
    "body_fat_percentage" DECIMAL(65,30) NOT NULL,
    "register_date" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "meal_history" (
    "user_id" INTEGER NOT NULL,
    "id" INTEGER NOT NULL,
    "category" INTEGER NOT NULL,
    "image_path" TEXT NOT NULL,
    "register_date" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "exercise" (
    "user_id" INTEGER NOT NULL,
    "id" INTEGER NOT NULL,
    "work" TEXT NOT NULL,
    "calorie" INTEGER NOT NULL,
    "time" INTEGER NOT NULL,
    "register_date" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "diary" (
    "user_id" INTEGER NOT NULL,
    "id" INTEGER NOT NULL,
    "content" TEXT NOT NULL,
    "register_date" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "column" (
    "id" SERIAL NOT NULL,
    "category" INTEGER NOT NULL,
    "image_path" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "is_uploaded" BOOLEAN NOT NULL,
    "register_date" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "column_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "column_hash_tag" (
    "column_id" INTEGER NOT NULL,
    "id" INTEGER NOT NULL,
    "tag" TEXT NOT NULL,
    "register_date" TIMESTAMP(3) NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "body_record_user_id_id_key" ON "body_record"("user_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "meal_history_user_id_id_key" ON "meal_history"("user_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "exercise_user_id_id_key" ON "exercise"("user_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "diary_user_id_id_key" ON "diary"("user_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "column_hash_tag_column_id_id_key" ON "column_hash_tag"("column_id", "id");

-- AddForeignKey
ALTER TABLE "body_record" ADD CONSTRAINT "body_record_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE "meal_history" ADD CONSTRAINT "meal_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE "exercise" ADD CONSTRAINT "exercise_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE "diary" ADD CONSTRAINT "diary_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE "column_hash_tag" ADD CONSTRAINT "column_hash_tag_column_id_fkey" FOREIGN KEY ("column_id") REFERENCES "column"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
