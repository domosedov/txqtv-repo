import { SQL } from "bun";

const pg = new SQL("postgresql://domosed:mypassword@80.93.62.85:5433/domosed");

async function testTodosTable() {
  try {
    console.log("1. Создаем таблицу todos...");
    await pg`
      CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        completed BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    console.log("✅ Таблица todos создана");

    console.log("\n2. Добавляем тестовые записи...");
    await pg`
      INSERT INTO todos (title, description, completed) VALUES 
      ('Изучить Bun', 'Изучить основы работы с Bun runtime', false),
      ('Создать проект', 'Создать новый Next.js проект с Bun', true)
    `;
    console.log("✅ Записи добавлены");

    console.log("\n3. Запрашиваем все записи...");
    const todos = await pg`SELECT * FROM todos ORDER BY id`;
    console.log("📋 Все todos:");
    todos.forEach((todo) => {
      console.log(
        `  ID: ${todo.id}, Заголовок: ${todo.title}, Выполнено: ${
          todo.completed ? "✅" : "❌"
        }`,
      );
    });

    console.log("\n4. Запрашиваем только незавершенные задачи...");
    const incompleteTodos =
      await pg`SELECT * FROM todos WHERE completed = false`;
    console.log("📋 Незавершенные todos:");
    incompleteTodos.forEach((todo) => {
      console.log(`  ID: ${todo.id}, Заголовок: ${todo.title}`);
    });

    console.log("\n5. Удаляем таблицу todos...");
    await pg`DROP TABLE IF EXISTS todos`;
    console.log("✅ Таблица todos удалена");
  } catch (error) {
    console.error("❌ Ошибка:", error);
  } finally {
    await pg.close();
    console.log("\n🔌 Соединение с базой данных закрыто");
  }
}

testTodosTable();
