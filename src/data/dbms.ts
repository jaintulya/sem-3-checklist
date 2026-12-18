import type { SubjectData } from '../types/exam';

export const dbmsData: SubjectData = {
  "id": "dbms",
  "mcqs": [
    {
      "id": "dbms-mcq-1",
      "number": 1,
      "topic": "DBMS & Microservices",
      "question": "A Common Table Expression (CTE) is defined using:",
      "options": [
        {
          "label": "A",
          "text": "WITH"
        },
        {
          "label": "B",
          "text": "HAVING"
        },
        {
          "label": "C",
          "text": "DECLARE"
        },
        {
          "label": "D",
          "text": "DEFINE"
        }
      ],
      "correctIndex": 0,
      "explanation": "A Common Table Expression (CTE) is declared using the WITH clause before the main query."
    },
    {
      "id": "dbms-mcq-2",
      "number": 2,
      "topic": "DBMS & Microservices",
      "question": "Which function joins two or more strings?",
      "options": [
        {
          "label": "A",
          "text": "SUBSTRING"
        },
        {
          "label": "B",
          "text": "TRIM"
        },
        {
          "label": "C",
          "text": "LENGTH"
        },
        {
          "label": "D",
          "text": "CONCAT"
        }
      ],
      "correctIndex": 3,
      "explanation": "CONCAT(str1, str2, ...) joins two or more strings together."
    },
    {
      "id": "dbms-mcq-3",
      "number": 3,
      "topic": "DBMS & Microservices",
      "question": "Which Node.js package is commonly used to connect to PostgreSQL?",
      "options": [
        {
          "label": "A",
          "text": "mongoose"
        },
        {
          "label": "B",
          "text": "express"
        },
        {
          "label": "C",
          "text": "nodemon"
        },
        {
          "label": "D",
          "text": "pg"
        }
      ],
      "correctIndex": 3,
      "explanation": "The 'pg' (node-postgres) library is the standard PostgreSQL client for Node.js."
    },
    {
      "id": "dbms-mcq-4",
      "number": 4,
      "topic": "DBMS & Microservices",
      "question": "Which keyword removes duplicate rows from a query result?",
      "options": [
        {
          "label": "A",
          "text": "UNIQUE"
        },
        {
          "label": "B",
          "text": "REMOVE"
        },
        {
          "label": "C",
          "text": "DISTINCT"
        },
        {
          "label": "D",
          "text": "LIMIT"
        }
      ],
      "correctIndex": 2,
      "explanation": "SELECT DISTINCT removes duplicate rows from the query output."
    },
    {
      "id": "dbms-mcq-5",
      "number": 5,
      "topic": "DBMS & Microservices",
      "question": "Which window function gives tied rows the same rank without leaving gaps?",
      "options": [
        {
          "label": "A",
          "text": "ROW_NUMBER()"
        },
        {
          "label": "B",
          "text": "RANK()"
        },
        {
          "label": "C",
          "text": "DENSE_RANK()"
        },
        {
          "label": "D",
          "text": "NTILE()"
        }
      ],
      "correctIndex": 2,
      "explanation": "DENSE_RANK() assigns the same rank to ties without skipping the next rank number."
    },
    {
      "id": "dbms-mcq-6",
      "number": 6,
      "topic": "DBMS & Microservices",
      "question": "Which practice helps prevent SQL injection in a Node.js application?",
      "options": [
        {
          "label": "A",
          "text": "Parameterized queries"
        },
        {
          "label": "B",
          "text": "String concatenation"
        },
        {
          "label": "C",
          "text": "Disabling indexes"
        },
        {
          "label": "D",
          "text": "Using SELECT *"
        }
      ],
      "correctIndex": 0,
      "explanation": "Parameterized queries ($1, $2) separate SQL code from user input to prevent SQL injection."
    },
    {
      "id": "dbms-mcq-7",
      "number": 7,
      "topic": "DBMS & Microservices",
      "question": "Which of the following is a DCL command?",
      "options": [
        {
          "label": "A",
          "text": "INSERT"
        },
        {
          "label": "B",
          "text": "GRANT"
        },
        {
          "label": "C",
          "text": "COMMIT"
        },
        {
          "label": "D",
          "text": "TRUNCATE"
        }
      ],
      "correctIndex": 1,
      "explanation": "GRANT and REVOKE are Data Control Language (DCL) commands for permissions."
    },
    {
      "id": "dbms-mcq-8",
      "number": 8,
      "topic": "DBMS & Microservices",
      "question": "The default port number of PostgreSQL is:",
      "options": [
        {
          "label": "A",
          "text": "5432"
        },
        {
          "label": "B",
          "text": "3306"
        },
        {
          "label": "C",
          "text": "27017"
        },
        {
          "label": "D",
          "text": "8080"
        }
      ],
      "correctIndex": 0,
      "explanation": "PostgreSQL listens on port 5432 by default (MySQL uses 3306, MongoDB uses 27017)."
    },
    {
      "id": "dbms-mcq-9",
      "number": 9,
      "topic": "DBMS & Microservices",
      "question": "Which PostgreSQL type is used for an auto-incrementing integer column?",
      "options": [
        {
          "label": "A",
          "text": "INTEGER"
        },
        {
          "label": "B",
          "text": "UUID"
        },
        {
          "label": "C",
          "text": "SERIAL"
        },
        {
          "label": "D",
          "text": "NUMERIC"
        }
      ],
      "correctIndex": 2,
      "explanation": "SERIAL automatically creates a sequence for auto-incrementing integer IDs in PostgreSQL."
    },
    {
      "id": "dbms-mcq-10",
      "number": 10,
      "topic": "DBMS & Microservices",
      "question": "Microservices should interact with each other mainly through:",
      "options": [
        {
          "label": "A",
          "text": "Direct access to each other's tables"
        },
        {
          "label": "B",
          "text": "Well-defined APIs or messages"
        },
        {
          "label": "C",
          "text": "Shared global variables"
        },
        {
          "label": "D",
          "text": "Manual file copying"
        }
      ],
      "correctIndex": 1,
      "explanation": "Microservices are decoupled and communicate via APIs (REST/gRPC) or message brokers."
    },
    {
      "id": "dbms-mcq-11",
      "number": 11,
      "topic": "DBMS & Microservices",
      "question": "Which PostgreSQL command displays a query's execution plan?",
      "options": [
        {
          "label": "A",
          "text": "SHOW PLAN"
        },
        {
          "label": "B",
          "text": "EXPLAIN"
        },
        {
          "label": "C",
          "text": "DESCRIBE"
        },
        {
          "label": "D",
          "text": "TRACE"
        }
      ],
      "correctIndex": 1,
      "explanation": "EXPLAIN (or EXPLAIN ANALYZE) shows the query execution plan chosen by PostgreSQL."
    },
    {
      "id": "dbms-mcq-12",
      "number": 12,
      "topic": "DBMS & Microservices",
      "question": "Adding more servers to handle increased load is called:",
      "options": [
        {
          "label": "A",
          "text": "Vertical scaling"
        },
        {
          "label": "B",
          "text": "Horizontal scaling"
        },
        {
          "label": "C",
          "text": "Normalization"
        },
        {
          "label": "D",
          "text": "Indexing"
        }
      ],
      "correctIndex": 1,
      "explanation": "Horizontal scaling (scaling out) adds more server nodes; vertical scaling adds CPU/RAM to one node."
    },
    {
      "id": "dbms-mcq-13",
      "number": 13,
      "topic": "DBMS & Microservices",
      "question": "The Isolation property of ACID ensures that:",
      "options": [
        {
          "label": "A",
          "text": "Data is stored permanently"
        },
        {
          "label": "B",
          "text": "Concurrent transactions do not interfere with each other"
        },
        {
          "label": "C",
          "text": "A transaction is all-or-nothing"
        },
        {
          "label": "D",
          "text": "Data follows all constraints"
        }
      ],
      "correctIndex": 1,
      "explanation": "Isolation ensures concurrent transactions do not see each other's incomplete changes."
    },
    {
      "id": "dbms-mcq-14",
      "number": 14,
      "topic": "DBMS & Microservices",
      "question": "The default index type in PostgreSQL is:",
      "options": [
        {
          "label": "A",
          "text": "Hash"
        },
        {
          "label": "B",
          "text": "GIN"
        },
        {
          "label": "C",
          "text": "B-tree"
        },
        {
          "label": "D",
          "text": "BRIN"
        }
      ],
      "correctIndex": 2,
      "explanation": "PostgreSQL creates a B-tree index by default with CREATE INDEX."
    },
    {
      "id": "dbms-mcq-15",
      "number": 15,
      "topic": "DBMS & Microservices",
      "question": "In an ER diagram, a weak entity is represented by:",
      "options": [
        {
          "label": "A",
          "text": "A single rectangle"
        },
        {
          "label": "B",
          "text": "A double rectangle"
        },
        {
          "label": "C",
          "text": "A diamond"
        },
        {
          "label": "D",
          "text": "An oval"
        }
      ],
      "correctIndex": 1,
      "explanation": "In ER diagrams, a weak entity is drawn as a double rectangle."
    },
    {
      "id": "dbms-mcq-16",
      "number": 16,
      "topic": "DBMS & Microservices",
      "question": "Which join returns all rows from the left table and matching rows from the right table?",
      "options": [
        {
          "label": "A",
          "text": "LEFT JOIN"
        },
        {
          "label": "B",
          "text": "INNER JOIN"
        },
        {
          "label": "C",
          "text": "RIGHT JOIN"
        },
        {
          "label": "D",
          "text": "CROSS JOIN"
        }
      ],
      "correctIndex": 0,
      "explanation": "LEFT JOIN returns all rows from the left table plus matching rows (or NULLs) from the right table."
    },
    {
      "id": "dbms-mcq-17",
      "number": 17,
      "topic": "DBMS & Microservices",
      "question": "In a three-tier architecture, the middle tier is the:",
      "options": [
        {
          "label": "A",
          "text": "Presentation layer"
        },
        {
          "label": "B",
          "text": "Database server"
        },
        {
          "label": "C",
          "text": "Application server"
        },
        {
          "label": "D",
          "text": "Client browser"
        }
      ],
      "correctIndex": 2,
      "explanation": "In 3-tier architecture: Presentation (tier 1) → Application Server (tier 2) → Database (tier 3)."
    },
    {
      "id": "dbms-mcq-18",
      "number": 18,
      "topic": "DBMS & Microservices",
      "question": "A monolithic application is:",
      "options": [
        {
          "label": "A",
          "text": "Many independent services"
        },
        {
          "label": "B",
          "text": "A single deployable unit"
        },
        {
          "label": "C",
          "text": "A type of database"
        },
        {
          "label": "D",
          "text": "A message broker"
        }
      ],
      "correctIndex": 1,
      "explanation": "A monolithic application packages UI, business logic, and data access into one deployable unit."
    },
    {
      "id": "dbms-mcq-19",
      "number": 19,
      "topic": "DBMS & Microservices",
      "question": "Removing partial dependencies from a relation gives:",
      "options": [
        {
          "label": "A",
          "text": "1NF"
        },
        {
          "label": "B",
          "text": "2NF"
        },
        {
          "label": "C",
          "text": "3NF"
        },
        {
          "label": "D",
          "text": "BCNF"
        }
      ],
      "correctIndex": 1,
      "explanation": "Second Normal Form (2NF) is achieved by removing partial dependencies from 1NF."
    },
    {
      "id": "dbms-mcq-20",
      "number": 20,
      "topic": "DBMS & Microservices",
      "question": "A key advantage of microservices is that:",
      "options": [
        {
          "label": "A",
          "text": "There is no network communication"
        },
        {
          "label": "B",
          "text": "All modules share one codebase"
        },
        {
          "label": "C",
          "text": "Services can be deployed and scaled independently"
        },
        {
          "label": "D",
          "text": "Testing is never required"
        }
      ],
      "correctIndex": 2,
      "explanation": "Each microservice can be built, deployed, and scaled independently."
    },
    {
      "id": "dbms-mcq-21",
      "number": 21,
      "topic": "DBMS & Microservices",
      "question": "Which partitioning method is most suitable for splitting data by date periods?",
      "options": [
        {
          "label": "A",
          "text": "Hash"
        },
        {
          "label": "B",
          "text": "List"
        },
        {
          "label": "C",
          "text": "Range"
        },
        {
          "label": "D",
          "text": "Vertical"
        }
      ],
      "correctIndex": 2,
      "explanation": "Range partitioning splits data into continuous ranges such as months or years."
    },
    {
      "id": "dbms-mcq-22",
      "number": 22,
      "topic": "DBMS & Microservices",
      "question": "In Two-Phase Locking, the first phase is the:",
      "options": [
        {
          "label": "A",
          "text": "Shrinking phase"
        },
        {
          "label": "B",
          "text": "Commit phase"
        },
        {
          "label": "C",
          "text": "Validation phase"
        },
        {
          "label": "D",
          "text": "Growing phase"
        }
      ],
      "correctIndex": 3,
      "explanation": "Two-Phase Locking (2PL) starts with the Growing phase (acquiring locks) followed by Shrinking (releasing locks)."
    },
    {
      "id": "dbms-mcq-23",
      "number": 23,
      "topic": "DBMS & Microservices",
      "question": "The first step in query processing is:",
      "options": [
        {
          "label": "A",
          "text": "Parsing"
        },
        {
          "label": "B",
          "text": "Execution"
        },
        {
          "label": "C",
          "text": "Optimization"
        },
        {
          "label": "D",
          "text": "Returning results"
        }
      ],
      "correctIndex": 0,
      "explanation": "Query processing begins with parsing and syntax/semantic translation of SQL."
    },
    {
      "id": "dbms-mcq-24",
      "number": 24,
      "topic": "DBMS & Microservices",
      "question": "Which set operator combines two query results and keeps duplicates?",
      "options": [
        {
          "label": "A",
          "text": "UNION"
        },
        {
          "label": "B",
          "text": "UNION ALL"
        },
        {
          "label": "C",
          "text": "INTERSECT"
        },
        {
          "label": "D",
          "text": "EXCEPT"
        }
      ],
      "correctIndex": 1,
      "explanation": "UNION removes duplicates; UNION ALL keeps all rows including duplicates."
    },
    {
      "id": "dbms-mcq-25",
      "number": 25,
      "topic": "DBMS & Microservices",
      "question": "Reading the uncommitted data of another transaction is called a:",
      "options": [
        {
          "label": "A",
          "text": "Phantom read"
        },
        {
          "label": "B",
          "text": "Non-repeatable read"
        },
        {
          "label": "C",
          "text": "Dirty read"
        },
        {
          "label": "D",
          "text": "Lost update"
        }
      ],
      "correctIndex": 2,
      "explanation": "A dirty read happens when a transaction reads uncommitted changes that may later roll back."
    },
    {
      "id": "dbms-mcq-26",
      "number": 26,
      "topic": "DBMS & Microservices",
      "question": "Which of the following is a DML command?",
      "options": [
        {
          "label": "A",
          "text": "CREATE"
        },
        {
          "label": "B",
          "text": "UPDATE"
        },
        {
          "label": "C",
          "text": "DROP"
        },
        {
          "label": "D",
          "text": "ALTER"
        }
      ],
      "correctIndex": 1,
      "explanation": "UPDATE is a DML (Data Manipulation Language) command; CREATE/DROP/ALTER are DDL."
    },
    {
      "id": "dbms-mcq-27",
      "number": 27,
      "topic": "DBMS & Microservices",
      "question": "Adding an index to a table generally:",
      "options": [
        {
          "label": "A",
          "text": "Speeds up both reads and writes"
        },
        {
          "label": "B",
          "text": "Speeds up reads but adds overhead to writes"
        },
        {
          "label": "C",
          "text": "Reduces storage used"
        },
        {
          "label": "D",
          "text": "Removes duplicate rows"
        }
      ],
      "correctIndex": 1,
      "explanation": "Indexes speed up SELECT lookups but slow down INSERT/UPDATE/DELETE because the index must also be updated."
    },
    {
      "id": "dbms-mcq-28",
      "number": 28,
      "topic": "DBMS & Microservices",
      "question": "The ability to change the conceptual schema without changing application programs is called:",
      "options": [
        {
          "label": "A",
          "text": "Logical data independence"
        },
        {
          "label": "B",
          "text": "Physical data independence"
        },
        {
          "label": "C",
          "text": "Data redundancy"
        },
        {
          "label": "D",
          "text": "Data integrity"
        }
      ],
      "correctIndex": 0,
      "explanation": "Logical data independence lets the logical/conceptual schema change without breaking apps."
    },
    {
      "id": "dbms-mcq-29",
      "number": 29,
      "topic": "DBMS & Microservices",
      "question": "The Durability property of ACID ensures that:",
      "options": [
        {
          "label": "A",
          "text": "Transactions run one at a time"
        },
        {
          "label": "B",
          "text": "Partial changes are saved"
        },
        {
          "label": "C",
          "text": "Committed data survives system failures"
        },
        {
          "label": "D",
          "text": "Data is never duplicated"
        }
      ],
      "correctIndex": 2,
      "explanation": "Durability guarantees committed changes survive crashes via logs (e.g., WAL)."
    },
    {
      "id": "dbms-mcq-30",
      "number": 30,
      "topic": "DBMS & Microservices",
      "question": "Which constraint ensures that column values satisfy a given condition?",
      "options": [
        {
          "label": "A",
          "text": "UNIQUE"
        },
        {
          "label": "B",
          "text": "CHECK"
        },
        {
          "label": "C",
          "text": "DEFAULT"
        },
        {
          "label": "D",
          "text": "NOT NULL"
        }
      ],
      "correctIndex": 1,
      "explanation": "CHECK constraints enforce a boolean rule on column values (e.g., CHECK (age >= 18))."
    },
    {
      "id": "dbms-mcq-31",
      "number": 31,
      "topic": "DBMS & Microservices",
      "question": "Sharding is best described as:",
      "options": [
        {
          "label": "A",
          "text": "Vertical scaling of one server"
        },
        {
          "label": "B",
          "text": "Horizontal partitioning of data across multiple servers"
        },
        {
          "label": "C",
          "text": "Compressing tables"
        },
        {
          "label": "D",
          "text": "Taking backups"
        }
      ],
      "correctIndex": 1,
      "explanation": "Sharding distributes horizontal slices (shards) of a table across multiple database servers."
    },
    {
      "id": "dbms-mcq-32",
      "number": 32,
      "topic": "DBMS & Microservices",
      "question": "Which PostgreSQL data type stores JSON in a binary, indexable form?",
      "options": [
        {
          "label": "A",
          "text": "JSON"
        },
        {
          "label": "B",
          "text": "TEXT"
        },
        {
          "label": "C",
          "text": "JSONB"
        },
        {
          "label": "D",
          "text": "XML"
        }
      ],
      "correctIndex": 2,
      "explanation": "JSONB stores JSON in decomposed binary format and supports GIN indexing in PostgreSQL."
    },
    {
      "id": "dbms-mcq-33",
      "number": 33,
      "topic": "DBMS & Microservices",
      "question": "The main purpose of database clustering is:",
      "options": [
        {
          "label": "A",
          "text": "Reducing the number of columns"
        },
        {
          "label": "B",
          "text": "High availability and scalability"
        },
        {
          "label": "C",
          "text": "Removing indexes"
        },
        {
          "label": "D",
          "text": "Encrypting data"
        }
      ],
      "correctIndex": 1,
      "explanation": "Database clustering connects multiple DB nodes for high availability (failover) and scalability."
    },
    {
      "id": "dbms-mcq-34",
      "number": 34,
      "topic": "DBMS & Microservices",
      "question": "Which PostgreSQL command reclaims space held by dead tuples?",
      "options": [
        {
          "label": "A",
          "text": "CLUSTER"
        },
        {
          "label": "B",
          "text": "VACUUM"
        },
        {
          "label": "C",
          "text": "TRUNCATE"
        },
        {
          "label": "D",
          "text": "DROP"
        }
      ],
      "correctIndex": 1,
      "explanation": "VACUUM reclaims storage occupied by dead tuples created by MVCC updates/deletes."
    },
    {
      "id": "dbms-mcq-35",
      "number": 35,
      "topic": "DBMS & Microservices",
      "question": "Which technique helps a database ensure atomicity and durability?",
      "options": [
        {
          "label": "A",
          "text": "Normalization"
        },
        {
          "label": "B",
          "text": "Denormalization"
        },
        {
          "label": "C",
          "text": "Hashing"
        },
        {
          "label": "D",
          "text": "Write-Ahead Logging"
        }
      ],
      "correctIndex": 3,
      "explanation": "Write-Ahead Logging (WAL) writes changes to disk logs before data pages to ensure Atomicity & Durability."
    },
    {
      "id": "dbms-mcq-36",
      "number": 36,
      "topic": "DBMS & Microservices",
      "question": "A relation is in First Normal Form (1NF) when:",
      "options": [
        {
          "label": "A",
          "text": "It has no partial dependency"
        },
        {
          "label": "B",
          "text": "All attributes hold atomic values"
        },
        {
          "label": "C",
          "text": "It has no transitive dependency"
        },
        {
          "label": "D",
          "text": "Every determinant is a candidate key"
        }
      ],
      "correctIndex": 1,
      "explanation": "1NF requires atomic (indivisible) attribute values with no repeating groups."
    },
    {
      "id": "dbms-mcq-37",
      "number": 37,
      "topic": "DBMS & Microservices",
      "question": "Which normal form requires every determinant to be a candidate key?",
      "options": [
        {
          "label": "A",
          "text": "2NF"
        },
        {
          "label": "B",
          "text": "BCNF"
        },
        {
          "label": "C",
          "text": "1NF"
        },
        {
          "label": "D",
          "text": "3NF"
        }
      ],
      "correctIndex": 1,
      "explanation": "BCNF (Boyce-Codd Normal Form) requires every non-trivial determinant to be a candidate key."
    },
    {
      "id": "dbms-mcq-38",
      "number": 38,
      "topic": "DBMS & Microservices",
      "question": "Which command makes the changes of a transaction permanent?",
      "options": [
        {
          "label": "A",
          "text": "ROLLBACK"
        },
        {
          "label": "B",
          "text": "SAVEPOINT"
        },
        {
          "label": "C",
          "text": "COMMIT"
        },
        {
          "label": "D",
          "text": "SET"
        }
      ],
      "correctIndex": 2,
      "explanation": "COMMIT permanently saves all changes made in the current transaction."
    },
    {
      "id": "dbms-mcq-39",
      "number": 39,
      "topic": "DBMS & Microservices",
      "question": "A minimal super key is called a:",
      "options": [
        {
          "label": "A",
          "text": "Foreign key"
        },
        {
          "label": "B",
          "text": "Composite key"
        },
        {
          "label": "C",
          "text": "Surrogate key"
        },
        {
          "label": "D",
          "text": "Candidate key"
        }
      ],
      "correctIndex": 3,
      "explanation": "A candidate key is a minimal super key (no proper subset is a super key)."
    },
    {
      "id": "dbms-mcq-40",
      "number": 40,
      "topic": "DBMS & Microservices",
      "question": "Which of the following is an advantage of a DBMS over a file system?",
      "options": [
        {
          "label": "A",
          "text": "Increased data redundancy"
        },
        {
          "label": "B",
          "text": "Reduced data redundancy"
        },
        {
          "label": "C",
          "text": "No concurrent access"
        },
        {
          "label": "D",
          "text": "No security"
        }
      ],
      "correctIndex": 1,
      "explanation": "A DBMS centralizes and normalizes data, reducing redundancy compared to flat files."
    },
    {
      "id": "dbms-mcq-41",
      "number": 41,
      "topic": "DBMS & Microservices",
      "question": "A subquery that refers to a column of the outer query is called a:",
      "options": [
        {
          "label": "A",
          "text": "Scalar subquery"
        },
        {
          "label": "B",
          "text": "Nested view"
        },
        {
          "label": "C",
          "text": "Correlated subquery"
        },
        {
          "label": "D",
          "text": "Independent subquery"
        }
      ],
      "correctIndex": 2,
      "explanation": "A correlated subquery depends on values from each row of the outer query."
    },
    {
      "id": "dbms-mcq-42",
      "number": 42,
      "topic": "DBMS & Microservices",
      "question": "The recommended data pattern in microservices is:",
      "options": [
        {
          "label": "A",
          "text": "One shared database for all services"
        },
        {
          "label": "B",
          "text": "Database per service"
        },
        {
          "label": "C",
          "text": "No database"
        },
        {
          "label": "D",
          "text": "Only file storage"
        }
      ],
      "correctIndex": 1,
      "explanation": "Microservices use the Database-per-Service pattern for loose coupling and independent scaling."
    },
    {
      "id": "dbms-mcq-43",
      "number": 43,
      "topic": "DBMS & Microservices",
      "question": "A consumer acknowledgement in RabbitMQ:",
      "options": [
        {
          "label": "A",
          "text": "Confirms the message was processed"
        },
        {
          "label": "B",
          "text": "Creates a new queue"
        },
        {
          "label": "C",
          "text": "Encrypts the message"
        },
        {
          "label": "D",
          "text": "Restarts the broker"
        }
      ],
      "correctIndex": 0,
      "explanation": "An ACK tells RabbitMQ that the consumer successfully processed the message so it can be removed."
    },
    {
      "id": "dbms-mcq-44",
      "number": 44,
      "topic": "DBMS & Microservices",
      "question": "An M:N relationship is converted into tables by:",
      "options": [
        {
          "label": "A",
          "text": "Adding a foreign key to only one entity"
        },
        {
          "label": "B",
          "text": "Merging both entities into one table"
        },
        {
          "label": "C",
          "text": "Creating a junction table with both keys"
        },
        {
          "label": "D",
          "text": "Ignoring the relationship"
        }
      ],
      "correctIndex": 2,
      "explanation": "An M:N relationship requires a separate junction (bridge) table holding foreign keys of both entities."
    },
    {
      "id": "dbms-mcq-45",
      "number": 45,
      "topic": "DBMS & Microservices",
      "question": "PostgreSQL is best classified as a(n):",
      "options": [
        {
          "label": "A",
          "text": "Object-relational database"
        },
        {
          "label": "B",
          "text": "Key-value store"
        },
        {
          "label": "C",
          "text": "Graph database"
        },
        {
          "label": "D",
          "text": "Flat-file system"
        }
      ],
      "correctIndex": 0,
      "explanation": "PostgreSQL is an Object-Relational Database Management System (ORDBMS)."
    },
    {
      "id": "dbms-mcq-46",
      "number": 46,
      "topic": "DBMS & Microservices",
      "question": "Which clause is used to filter groups after aggregation?",
      "options": [
        {
          "label": "A",
          "text": "WHERE"
        },
        {
          "label": "B",
          "text": "HAVING"
        },
        {
          "label": "C",
          "text": "GROUP BY"
        },
        {
          "label": "D",
          "text": "ORDER BY"
        }
      ],
      "correctIndex": 1,
      "explanation": "HAVING filters grouped rows after GROUP BY, whereas WHERE filters individual rows before grouping."
    },
    {
      "id": "dbms-mcq-47",
      "number": 47,
      "topic": "DBMS & Microservices",
      "question": "Which PostgreSQL index type is best suited for full-text search and JSONB data?",
      "options": [
        {
          "label": "A",
          "text": "B-tree"
        },
        {
          "label": "B",
          "text": "GIN"
        },
        {
          "label": "C",
          "text": "Hash"
        },
        {
          "label": "D",
          "text": "BRIN"
        }
      ],
      "correctIndex": 1,
      "explanation": "GIN (Generalized Inverted Index) is optimized for multi-value data like JSONB, arrays, and full-text search."
    },
    {
      "id": "dbms-mcq-48",
      "number": 48,
      "topic": "DBMS & Microservices",
      "question": "The Saga pattern is used in microservices to manage:",
      "options": [
        {
          "label": "A",
          "text": "UI rendering"
        },
        {
          "label": "B",
          "text": "Distributed transactions"
        },
        {
          "label": "C",
          "text": "Caching only"
        },
        {
          "label": "D",
          "text": "Compilation"
        }
      ],
      "correctIndex": 1,
      "explanation": "The Saga pattern coordinates distributed transactions across multiple services using local steps and compensations."
    },
    {
      "id": "dbms-mcq-49",
      "number": 49,
      "topic": "DBMS & Microservices",
      "question": "A deadlock occurs when:",
      "options": [
        {
          "label": "A",
          "text": "Transactions wait for each other's locks"
        },
        {
          "label": "B",
          "text": "A query has a syntax error"
        },
        {
          "label": "C",
          "text": "A table has no index"
        },
        {
          "label": "D",
          "text": "A transaction commits early"
        }
      ],
      "correctIndex": 0,
      "explanation": "A deadlock occurs when two or more transactions wait in a cycle for locks held by each other."
    },
    {
      "id": "dbms-mcq-50",
      "number": 50,
      "topic": "DBMS & Microservices",
      "question": "A relation is in 3NF when it is in 2NF and:",
      "options": [
        {
          "label": "A",
          "text": "Has no transitive dependency"
        },
        {
          "label": "B",
          "text": "Has no atomic values"
        },
        {
          "label": "C",
          "text": "Has no primary key"
        },
        {
          "label": "D",
          "text": "Has no foreign key"
        }
      ],
      "correctIndex": 0,
      "explanation": "3NF requires being in 2NF with no transitive dependencies (non-key → non-key)."
    },
    {
      "id": "dbms-mcq-51",
      "number": 51,
      "topic": "DBMS & Microservices",
      "question": "In RabbitMQ, a producer normally publishes messages to:",
      "options": [
        {
          "label": "A",
          "text": "A consumer"
        },
        {
          "label": "B",
          "text": "A table"
        },
        {
          "label": "C",
          "text": "An API gateway"
        },
        {
          "label": "D",
          "text": "An exchange"
        }
      ],
      "correctIndex": 3,
      "explanation": "In RabbitMQ, producers send messages to an Exchange, which routes them to queues."
    },
    {
      "id": "dbms-mcq-52",
      "number": 52,
      "topic": "DBMS & Microservices",
      "question": "Read replicas are mainly used to:",
      "options": [
        {
          "label": "A",
          "text": "Encrypt data"
        },
        {
          "label": "B",
          "text": "Reduce table columns"
        },
        {
          "label": "C",
          "text": "Replace backups"
        },
        {
          "label": "D",
          "text": "Distribute read traffic"
        }
      ],
      "correctIndex": 3,
      "explanation": "Read replicas receive copies of data from the primary DB to offload SELECT/read traffic."
    },
    {
      "id": "dbms-mcq-53",
      "number": 53,
      "topic": "DBMS & Microservices",
      "question": "Which function returns the current date and time in PostgreSQL?",
      "options": [
        {
          "label": "A",
          "text": "TODAY()"
        },
        {
          "label": "B",
          "text": "GETDATE()"
        },
        {
          "label": "C",
          "text": "SYSDATE()"
        },
        {
          "label": "D",
          "text": "NOW()"
        }
      ],
      "correctIndex": 3,
      "explanation": "NOW() returns the current date and time with time zone in PostgreSQL."
    },
    {
      "id": "dbms-mcq-54",
      "number": 54,
      "topic": "DBMS & Microservices",
      "question": "PostgreSQL handles concurrent reads and writes without heavy read locking using:",
      "options": [
        {
          "label": "A",
          "text": "MVCC"
        },
        {
          "label": "B",
          "text": "Only table-level locks"
        },
        {
          "label": "C",
          "text": "Single-user mode"
        },
        {
          "label": "D",
          "text": "Cooperative threads"
        }
      ],
      "correctIndex": 0,
      "explanation": "MVCC (Multi-Version Concurrency Control) lets readers and writers work simultaneously without blocking each other."
    },
    {
      "id": "dbms-mcq-55",
      "number": 55,
      "topic": "DBMS & Microservices",
      "question": "The role of an API gateway in microservices is to:",
      "options": [
        {
          "label": "A",
          "text": "Store data"
        },
        {
          "label": "B",
          "text": "Act as a single entry point and route requests to services"
        },
        {
          "label": "C",
          "text": "Compile code"
        },
        {
          "label": "D",
          "text": "Replace all databases"
        }
      ],
      "correctIndex": 1,
      "explanation": "An API Gateway acts as a single entry point handling routing, auth, and rate limiting."
    },
    {
      "id": "dbms-mcq-56",
      "number": 56,
      "topic": "DBMS & Microservices",
      "question": "A multivalued attribute in an ER diagram is represented by:",
      "options": [
        {
          "label": "A",
          "text": "A dashed oval"
        },
        {
          "label": "B",
          "text": "A double oval"
        },
        {
          "label": "C",
          "text": "A rectangle"
        },
        {
          "label": "D",
          "text": "A diamond"
        }
      ],
      "correctIndex": 1,
      "explanation": "In ER diagrams, a multivalued attribute (e.g., phone numbers) is shown as a double oval."
    },
    {
      "id": "dbms-mcq-57",
      "number": 57,
      "topic": "DBMS & Microservices",
      "question": "Which of the following is asynchronous communication between microservices?",
      "options": [
        {
          "label": "A",
          "text": "REST call"
        },
        {
          "label": "B",
          "text": "gRPC call"
        },
        {
          "label": "C",
          "text": "Message broker (e.g., Kafka)"
        },
        {
          "label": "D",
          "text": "HTTP GET"
        }
      ],
      "correctIndex": 2,
      "explanation": "Message brokers (RabbitMQ, Kafka) allow producers and consumers to communicate asynchronously via queues."
    },
    {
      "id": "dbms-mcq-58",
      "number": 58,
      "topic": "DBMS & Microservices",
      "question": "In PostgreSQL, a stored procedure is invoked using:",
      "options": [
        {
          "label": "A",
          "text": "SELECT"
        },
        {
          "label": "B",
          "text": "CALL"
        },
        {
          "label": "C",
          "text": "RUN"
        },
        {
          "label": "D",
          "text": "OPEN"
        }
      ],
      "correctIndex": 1,
      "explanation": "PostgreSQL stored procedures are executed using CALL procedure_name(...)."
    },
    {
      "id": "dbms-mcq-59",
      "number": 59,
      "topic": "DBMS & Microservices",
      "question": "Which key is used to enforce referential integrity?",
      "options": [
        {
          "label": "A",
          "text": "Foreign key"
        },
        {
          "label": "B",
          "text": "Primary key"
        },
        {
          "label": "C",
          "text": "Unique key"
        },
        {
          "label": "D",
          "text": "Super key"
        }
      ],
      "correctIndex": 0,
      "explanation": "A Foreign Key links to a Primary Key in another table and enforces referential integrity."
    },
    {
      "id": "dbms-mcq-60",
      "number": 60,
      "topic": "DBMS & Microservices",
      "question": "A view in SQL is:",
      "options": [
        {
          "label": "A",
          "text": "A physical copy of a table"
        },
        {
          "label": "B",
          "text": "A type of index"
        },
        {
          "label": "C",
          "text": "A backup file"
        },
        {
          "label": "D",
          "text": "A virtual table based on a query"
        }
      ],
      "correctIndex": 3,
      "explanation": "A view is a saved SQL query acting as a virtual table (it does not store rows itself)."
    }
  ],
  "threeMarks": [
    {
      "id": "dbms-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Define entity, attribute and relationship in the ER model.",
      "answer": "In the **Entity-Relationship (ER) Model**:\n\n- **Entity:** A real-world object or thing with independent existence about which data is stored (e.g., `Student`, `Course`). Shown as a **rectangle**.\n- **Attribute:** A property or characteristic describing an entity (e.g., `roll_no`, `name`, `age`). Shown as an **oval**.\n- **Relationship:** A meaningful association between two or more entities (e.g., `Student` *enrolls in* `Course`). Shown as a **diamond**."
    },
    {
      "id": "dbms-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between a strong entity and a weak entity.",
      "answer": "| Feature | Strong Entity | Weak Entity |\n|---|---|---|\n| **Primary Key** | Has its own complete Primary Key | Has no full Primary Key (only a partial key/discriminator) |\n| **Existence** | Independent — can exist on its own | Dependent — cannot exist without an owner (identifying) entity |\n| **ER Symbol** | Single rectangle (`[ Entity ]`) | Double rectangle (`[[ Weak Entity ]]`) |\n| **Relationship** | Regular diamond | Double diamond (identifying relationship) |\n| **Example** | `Employee`, `Customer` | `Dependent` of an Employee, `OrderItem` |"
    },
    {
      "id": "dbms-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between DELETE, TRUNCATE and DROP.",
      "answer": "| Feature | DELETE | TRUNCATE | DROP |\n|---|---|---|---|\n| **Command Type** | DML | DDL | DDL |\n| **What it removes** | Specific rows (using `WHERE`) or all rows | All rows from a table | Entire table structure + data + indexes |\n| **Rollback** | Can be rolled back (in a transaction) | Transaction-safe in PostgreSQL; auto-commits in MySQL & Oracle | Transaction-safe in PostgreSQL; auto-commits in MySQL & Oracle |"
    },
    {
      "id": "dbms-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between the WHERE and HAVING clauses.",
      "answer": "| Feature | WHERE Clause | HAVING Clause |\n|---|---|---|\n| **Purpose** | Filters **individual rows** | Filters **grouped rows** |\n| **When applied** | **Before** `GROUP BY` | **After** `GROUP BY` |\n| **Aggregate functions** | Cannot use `COUNT()`, `SUM()`, `AVG()` directly | Can use aggregate functions (`HAVING COUNT(*) > 5`) |\n| **Example** | `WHERE salary > 30000` | `HAVING AVG(salary) > 30000` |"
    },
    {
      "id": "dbms-3m-5",
      "number": 5,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between INNER JOIN and LEFT JOIN.",
      "answer": "| Feature | INNER JOIN | LEFT JOIN (LEFT OUTER JOIN) |\n|---|---|---|\n| **Rows Returned** | Only rows that have a **match in both** tables | **All rows from the left table**, plus matching rows from the right table |\n| **Unmatched Left Rows** | Excluded from the result | Included in the result with `NULL` for right-table columns |\n| **Use Case** | Find students who are enrolled in a course | List all students, even if they haven't enrolled yet |"
    },
    {
      "id": "dbms-3m-6",
      "number": 6,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is normalization? Why is it needed?",
      "answer": "**Normalization** is the systematic process of organizing tables and columns in a database to remove duplicate data and ensure clean dependencies.\n\n**Why it is needed:**\n1. **Reduces Data Redundancy:** Avoids storing the same fact repeatedly (saves space).\n2. **Prevents Anomalies:** Eliminates **Insertion**, **Update**, and **Deletion** anomalies.\n3. **Improves Data Integrity:** Keeps data consistent when records change."
    },
    {
      "id": "dbms-3m-7",
      "number": 7,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Define 2NF and 3NF.",
      "answer": "- **Second Normal Form (2NF):**\n  A table is in 2NF if it is already in **1NF** and has **no partial dependency** (every non-key column must depend on the *entire* primary key, not just part of a composite key).\n- **Third Normal Form (3NF):**\n  A table is in 3NF if it is already in **2NF** and has **no transitive dependency** (non-key columns must depend *only* on the primary key, not on another non-key column: `Key → A → B` is not allowed)."
    },
    {
      "id": "dbms-3m-8",
      "number": 8,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a functional dependency? Give an example.",
      "answer": "A **Functional Dependency (`X → Y`)** is a constraint between two sets of attributes where the value of `X` (determinant) **uniquely determines** the value of `Y` (dependent).\n\n- **Meaning:** If two rows have the same `X` value, they must have the same `Y` value.\n- **Example:** In `Student(student_id, name, dept)`:\n  `student_id → name` and `student_id → dept` (knowing `student_id` uniquely tells us `name` and `dept`)."
    },
    {
      "id": "dbms-3m-9",
      "number": 9,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Define the ACID properties.",
      "answer": "**ACID** stands for four guarantees that make database transactions reliable:\n\n1. **Atomicity (All or Nothing):** Either every operation in a transaction succeeds, or all changes are rolled back.\n2. **Consistency:** A transaction brings the database from one valid state to another valid state (all constraints/rules hold).\n3. **Isolation:** Concurrent transactions run independently without seeing each other's uncommitted changes.\n4. **Durability:** Once committed, changes are saved permanently even if power fails or the system crashes."
    },
    {
      "id": "dbms-3m-10",
      "number": 10,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is an index? Differentiate between clustered and non-clustered indexes.",
      "answer": "An **Index** is a special lookup structure (usually a B-tree) that speeds up data retrieval (`SELECT`) on a table without scanning every row.\n\n| Feature | Clustered Index | Non-Clustered Index |\n|---|---|---|\n| **Physical Order** | Sorts and stores the actual table rows in index order | Separate structure with pointers to table rows |\n| **Count per Table** | Only **1** per table | Can have **many** per table |\n| **Lookup Speed** | Faster for range queries (no extra jump) | Needs one extra pointer lookup |"
    },
    {
      "id": "dbms-3m-11",
      "number": 11,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "State two disadvantages of creating too many indexes.",
      "answer": "Two main disadvantages of creating too many indexes:\n\n1. **Slower Write Operations:** Every `INSERT`, `UPDATE`, and `DELETE` must update not only the table but also **every index** on that table.\n2. **Extra Disk & Memory Usage:** Each index consumes additional disk space and RAM cache, which can hurt overall server performance."
    },
    {
      "id": "dbms-3m-12",
      "number": 12,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Explain COMMIT, ROLLBACK and SAVEPOINT.",
      "answer": "Transaction Control Language (TCL) commands manage database transactions:\n\n- **`COMMIT`:** Permanently saves all changes made in the current transaction to the database.\n- **`ROLLBACK`:** Undoes uncommitted changes and restores the database to the last committed state (or a savepoint).\n- **`SAVEPOINT`:** Sets a named marker inside a transaction so you can roll back partially (`ROLLBACK TO sp1`) without undoing the whole transaction."
    },
    {
      "id": "dbms-3m-13",
      "number": 13,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a transaction? Name its states.",
      "answer": "A **Transaction** is a single logical unit of work consisting of one or more database operations (like transferring money: `Debit` + `Credit`) that must succeed or fail together.\n\n**Five Transaction States:**\n1. **Active:** Transaction is currently executing.\n2. **Partially Committed:** Final statement executed, changes about to be written.\n3. **Committed:** All changes permanently saved.\n4. **Failed:** An error occurred; normal execution cannot continue.\n5. **Aborted:** Rolled back to the initial state prior to the transaction."
    },
    {
      "id": "dbms-3m-14",
      "number": 14,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is database clustering?",
      "answer": "**Database Clustering** means connecting **multiple database servers (nodes)** together so they work as one unified system.\n\n- **High Availability (Failover):** If the primary node goes down, a standby/replica node takes over automatically.\n- **Load Balancing & Scalability:** Read queries are distributed across multiple nodes to handle heavy traffic."
    },
    {
      "id": "dbms-3m-15",
      "number": 15,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between partitioning and sharding.",
      "answer": "| Feature | Partitioning | Sharding |\n|---|---|---|\n| **Where data lives** | Splits a large table inside **one database server** | Splits data across **multiple separate servers** |\n| **Goal** | Faster queries & easier maintenance on one machine | Horizontal scaling across machines |\n| **Complexity** | Simple (handled natively by DBMS) | Complex (needs shard key routing & distributed joins) |"
    },
    {
      "id": "dbms-3m-16",
      "number": 16,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a shard key? Why is its choice important?",
      "answer": "- **Shard Key:** A column (or set of columns) chosen to decide **which shard/server** a row belongs to (e.g., `user_id` or `country`).\n- **Why its choice is important:**\n  1. A **good shard key** spreads data and traffic evenly across all servers.\n  2. A **bad shard key** creates **hotspots** (one overloaded server while others sit idle) and forces slow cross-shard queries."
    },
    {
      "id": "dbms-3m-17",
      "number": 17,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Name the types of partitioning (range, list, hash) with one line each.",
      "answer": "Three main types of horizontal partitioning:\n\n1. **Range Partitioning:** Splits rows by continuous ranges of a column (e.g., orders split by year `2024`, `2025`, `2026`).\n2. **List Partitioning:** Splits rows based on an explicit list of discrete values (e.g., region IN `('North', 'South')`).\n3. **Hash Partitioning:** Applies a hash function to a key (`hash(id) % N`) to spread rows evenly across partitions."
    },
    {
      "id": "dbms-3m-18",
      "number": 18,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is PostgreSQL? Name two of its key features.",
      "answer": "**PostgreSQL** is a powerful, open-source **Object-Relational Database Management System (ORDBMS)** known for standards compliance and reliability.\n\n**Two Key Features:**\n1. **Rich Data Types:** Supports `JSONB`, arrays, `UUID`, geometric types, and custom types.\n2. **MVCC & ACID Compliance:** Handles high concurrency safely without readers blocking writers, with full ACID durability."
    },
    {
      "id": "dbms-3m-19",
      "number": 19,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "State the purpose of VACUUM in PostgreSQL.",
      "answer": "**`VACUUM`** in PostgreSQL is a maintenance command that cleans up **dead tuples** (old row versions left behind by `UPDATE` and `DELETE` under MVCC).\n\n- **Reclaims Disk Space:** Marks dead space reusable for future writes.\n- **Updates Statistics & Prevents Wraparound:** Keeps query planner fast (`VACUUM ANALYZE`) and prevents transaction ID wraparound issues."
    },
    {
      "id": "dbms-3m-20",
      "number": 20,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between JSON and JSONB in PostgreSQL.",
      "answer": "| Feature | JSON | JSONB |\n|---|---|---|\n| **Storage Format** | Exact plain text copy | Decomposed **binary** format |\n| **Write Speed** | Faster to insert (no parsing) | Slightly slower insert (parses once) |\n| **Query / Read Speed** | Slower (re-parses text every query) | **Much faster** to query |\n| **Indexing** | No GIN indexing | Supports **GIN indexes** (best for production) |"
    },
    {
      "id": "dbms-3m-21",
      "number": 21,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Name four index types supported by PostgreSQL.",
      "answer": "Four index types supported by PostgreSQL:\n\n1. **B-tree:** Default index; best for `=`, `<`, `>`, `BETWEEN`, and `ORDER BY`.\n2. **Hash:** Fast only for exact equality (`=`) comparisons.\n3. **GIN (Generalized Inverted Index):** Best for `JSONB`, arrays, and full-text search.\n4. **BRIN (Block Range Index):** Very small index for huge, naturally ordered tables (like timestamps/logs)."
    },
    {
      "id": "dbms-3m-22",
      "number": 22,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "State the purpose of EXPLAIN ANALYZE in PostgreSQL.",
      "answer": "**`EXPLAIN ANALYZE`** runs a SQL query and prints both the **chosen execution plan** and the **actual runtime metrics**.\n\n- Shows whether PostgreSQL used a **Sequential Scan** or **Index Scan**.\n- Displays **actual execution time**, **estimated vs. actual row counts**, and **join algorithms**—helping developers spot and fix slow queries."
    },
    {
      "id": "dbms-3m-23",
      "number": 23,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Define microservices architecture.",
      "answer": "**Microservices Architecture** is a software design style where an application is built as a collection of **small, independent services** rather than one big codebase.\n\n- Each service handles one business capability (e.g., Auth Service, Order Service, Payment Service).\n- Each service usually owns its **own database** and communicates via lightweight APIs (`REST`/`gRPC`) or message brokers (`RabbitMQ`/`Kafka`)."
    },
    {
      "id": "dbms-3m-24",
      "number": 24,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is the role of an API gateway?",
      "answer": "An **API Gateway** acts as the **single entry point** for all client requests (web/mobile) in a microservices system.\n\n**Key Roles:**\n1. **Routing:** Forwards requests to the right backend microservice.\n2. **Authentication & Security:** Verifies JWT/API keys in one place.\n3. **Rate Limiting & Caching:** Protects backend services from traffic spikes."
    },
    {
      "id": "dbms-3m-25",
      "number": 25,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Give two differences between monolithic and microservices architecture.",
      "answer": "| Feature | Monolithic Architecture | Microservices Architecture |\n|---|---|---|\n| **Codebase & Deployment** | Single codebase deployed as one unit | Many small independent services deployed separately |\n| **Scaling** | Must scale the entire application together | Can scale only high-traffic services individually |\n| **Database** | Usually one shared database | Database-per-service pattern |"
    },
    {
      "id": "dbms-3m-26",
      "number": 26,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between a super key and a candidate key.",
      "answer": "| Feature | Super Key | Candidate Key |\n|---|---|---|\n| **Definition** | Any set of attributes that uniquely identifies a row | A **minimal** super key (no redundant attributes) |\n| **Redundancy** | May contain extra unnecessary attributes | Contains **no** extra attributes |\n| **Example (`Student`)** | `{id}`, `{id, name}`, `{id, email}` | `{id}`, `{email}` |"
    },
    {
      "id": "dbms-3m-27",
      "number": 27,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between a primary key and a foreign key.",
      "answer": "| Feature | Primary Key | Foreign Key |\n|---|---|---|\n| **Purpose** | Uniquely identifies each row in its own table | Links a row to a Primary Key in another table |\n| **NULL Values** | **Never allows** `NULL` | Can contain `NULL` (unless `NOT NULL` set) |\n| **Duplicates** | Must be **unique** (no duplicates) | Can have duplicate values (many-to-one) |\n| **Count per Table** | Only **1** per table | A table can have **multiple** foreign keys |"
    },
    {
      "id": "dbms-3m-28",
      "number": 28,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is cardinality in the ER model? Name its types.",
      "answer": "**Cardinality** specifies the maximum number of entity instances that can participate in a relationship between two entities.\n\n**Four Types:**\n1. **One-to-One (`1:1`):** One person has one passport.\n2. **One-to-Many (`1:N`):** One department has many employees.\n3. **Many-to-One (`N:1`):** Many students belong to one college.\n4. **Many-to-Many (`M:N`):** Many students enroll in many courses."
    },
    {
      "id": "dbms-3m-29",
      "number": 29,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a partial dependency? Give an example.",
      "answer": "A **Partial Dependency** occurs when a non-prime (non-key) attribute depends on **only a part** of a composite candidate key, instead of the whole key.\n\n- **Example:** In `Enrollment(student_id, course_id, student_name)`, the composite key is `(student_id, course_id)`, but `student_id → student_name` depends only on `student_id`.\n- Partial dependencies violate **2NF**."
    },
    {
      "id": "dbms-3m-30",
      "number": 30,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a transitive dependency? Give an example.",
      "answer": "A **Transitive Dependency** occurs when a non-key attribute determines another non-key attribute through an intermediate attribute (`A → B` and `B → C`, so `A → C` indirectly).\n\n- **Example:** In `Employee(emp_id, dept_id, dept_name)`:\n  `emp_id → dept_id` and `dept_id → dept_name` (so `emp_id → dept_name` is transitive).\n- Transitive dependencies violate **3NF**."
    },
    {
      "id": "dbms-3m-31",
      "number": 31,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "State the condition for BCNF. How does it differ from 3NF?",
      "answer": "**BCNF (Boyce-Codd Normal Form) Condition:**\nA relation is in BCNF if for **every non-trivial functional dependency `X → Y`**, **`X` must be a Super Key** (candidate key or superset).\n\n**How it differs from 3NF:**\n- **3NF** allows `X → Y` even if `X` is *not* a super key, as long as `Y` is a **prime attribute** (part of some candidate key).\n- **BCNF** does **not** allow that exception—every determinant `X` must be a super key, making BCNF stricter than 3NF."
    },
    {
      "id": "dbms-3m-32",
      "number": 32,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a lossless-join decomposition?",
      "answer": "A **Lossless-Join Decomposition** means that when a table `R` is split into smaller tables `R1` and `R2`, joining `R1 ⋈ R2` gives back the **exact original rows** of `R` without creating any fake (spurious) rows.\n\n- **Condition:** The common attribute `(R1 ∩ R2)` must be a **super key** of either `R1` or `R2`."
    },
    {
      "id": "dbms-3m-33",
      "number": 33,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is dependency preservation in decomposition?",
      "answer": "**Dependency Preservation** means that after decomposing a table `R` into `R1, R2, ...`, every functional dependency `X → Y` of `R` can be checked directly inside **one single decomposed table** without needing to join tables back together.\n\n- This keeps constraint checking fast and prevents expensive joins on inserts/updates."
    },
    {
      "id": "dbms-3m-34",
      "number": 34,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "List the steps of query processing.",
      "answer": "The four main steps of **Query Processing**:\n\n1. **Parsing & Translation:** Checks SQL syntax, verifies table/column names, and translates SQL into Relational Algebra.\n2. **Optimization:** Cost-based optimizer generates different execution plans and picks the fastest/cheapest one.\n3. **Evaluation / Execution:** The execution engine runs the chosen plan against the database files/indexes.\n4. **Result Output:** Returns matching rows to the client."
    },
    {
      "id": "dbms-3m-35",
      "number": 35,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is query optimization? Why is it needed?",
      "answer": "**Query Optimization** is the process where the DBMS evaluates multiple possible execution plans for a SQL query and chooses the **lowest-cost (fastest) plan**.\n\n**Why it is needed:**\n1. The same SQL query can run in milliseconds (using an index) or minutes (full table scan).\n2. It picks optimal **join orders**, **indexes**, and **algorithms** automatically so developers don't have to tune physical storage manually."
    },
    {
      "id": "dbms-3m-36",
      "number": 36,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a correlated subquery? Give an example.",
      "answer": "A **Correlated Subquery** is an inner query that **references a column from the outer query**, so it executes **once for each row** of the outer query.\n\n**Example:** Find employees earning above their own department's average:\n```sql\nSELECT name, salary\nFROM Employees e\nWHERE salary > (\n  SELECT AVG(salary)\n  FROM Employees\n  WHERE dept_id = e.dept_id\n);\n```"
    },
    {
      "id": "dbms-3m-37",
      "number": 37,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between the IN and EXISTS operators.",
      "answer": "| Feature | IN Operator | EXISTS Operator |\n|---|---|---|\n| **How it works** | Compares a value against a list of values returned by the subquery | Checks whether the subquery returns **at least one row** (`TRUE`/`FALSE`) |\n| **NULL handling** | Can give unexpected empty results with `NOT IN` if `NULL` exists | Safely handles `NULL`s |\n| **Performance** | Good when subquery result list is small | Faster with large tables (stops at first match) |"
    },
    {
      "id": "dbms-3m-38",
      "number": 38,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a composite index? When is it useful?",
      "answer": "A **Composite Index** is an index created on **two or more columns** together (e.g., `CREATE INDEX idx_city_age ON Customer(city, age);`).\n\n**When it is useful:**\n- When queries frequently filter or sort by those multiple columns together (`WHERE city = 'Delhi' AND age > 25`), following the **leftmost prefix rule** (`city`, or `city + age`)."
    },
    {
      "id": "dbms-3m-39",
      "number": 39,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a deadlock? State one method to handle it.",
      "answer": "A **Deadlock** occurs when two or more transactions wait indefinitely in a cycle for locks held by each other (e.g., `T1` holds `A` and waits for `B`, while `T2` holds `B` and waits for `A`).\n\n**One Method to Handle It:**\n- **Deadlock Detection & Victim Rollback:** The DBMS builds a **Wait-For Graph**; if a cycle exists, it aborts one transaction (the victim) and rolls it back to free locks."
    },
    {
      "id": "dbms-3m-40",
      "number": 40,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between a shared lock and an exclusive lock.",
      "answer": "| Feature | Shared Lock (`S-Lock`) | Exclusive Lock (`X-Lock`) |\n|---|---|---|\n| **Used for** | Reading data (`SELECT`) | Modifying data (`INSERT`, `UPDATE`, `DELETE`) |\n| **Compatibility** | Multiple transactions can hold `S-Lock` on the same item at once | **Only one** transaction can hold `X-Lock`; blocks all other `S` and `X` locks |"
    }
  ],
  "sixMarks": [
    {
      "id": "dbms-6m-1",
      "number": 1,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the components of the ER model with notations. Draw an ER diagram for a Hospital Management System.",
      "answer": "### Components & Notations of the ER Model\n\n| Component | Meaning | ER Symbol |\n|---|---|---|\n| **Entity** | Real-world object (`Patient`, `Doctor`) | Single Rectangle `[ Entity ]` |\n| **Weak Entity** | Dependent entity without own PK (`Bill_Item`) | Double Rectangle `[[ Entity ]]` |\n| **Attribute** | Property of an entity (`name`, `age`) | Oval `( attr )` |\n| **Key Attribute** | Uniquely identifies an entity (`patient_id`) | Underlined inside Oval `( _id_ )` |\n| **Multivalued Attribute** | Multiple values (`phone_no`) | Double Oval `(( phone ))` |\n| **Derived Attribute** | Calculated from another (`age` from `dob`) | Dashed Oval `( -age- )` |\n| **Relationship** | Association between entities (`treats`) | Diamond `< treats >` |\n\n---\n\n### ER Diagram: Hospital Management System\n\n```text\n  (_patient_id_)   (name)   ((phone))\n         \\           |        /\n         [     PATIENT       ]\n                 │\n                 │ (1..N)\n                 ▼\n         <   CONSULTS   > ──── (visit_date)\n                 │\n                 │ (M..1)\n                 ▼\n         [     DOCTOR        ]\n         /       │             (_doc_id_)  (name)     (specialization)\n                 │\n                 │ (1..N)\n                 ▼\n         <   ASSIGNED_TO   >\n                 │\n                 │ (1..1)\n                 ▼\n         [      WARD         ]\n         /               (_ward_id_)       (ward_type)\n```\n\n- **Relationships:**\n  - `Patient` **consults** `Doctor` (`M:N` or `N:1` per visit) with attribute `visit_date`.\n  - `Doctor` is **assigned_to** `Ward` (`N:1`).\n  - `Patient` receives `Bill` (`1:N`), where `Bill_Item` can be a **weak entity** dependent on `Bill`."
    },
    {
      "id": "dbms-6m-2",
      "number": 2,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "For the schema `Employee(emp_id, name, salary, dept_id)` and `Department(dept_id, dept_name)`, write SQL queries to:\n1. List employees with department names.\n2. Find the department-wise average salary.\n3. Show departments having more than 5 employees.\n4. Find the second highest salary.\n5. List departments with no employees.",
      "answer": "### SQL Queries for `Employee` & `Department`\n\n**1. List employees with department names:**\n```sql\nSELECT e.emp_id, e.name, d.dept_name\nFROM Employee e\nINNER JOIN Department d ON e.dept_id = d.dept_id;\n```\n\n**2. Find the department-wise average salary:**\n```sql\nSELECT d.dept_name, AVG(e.salary) AS avg_salary\nFROM Department d\nJOIN Employee e ON d.dept_id = e.dept_id\nGROUP BY d.dept_id, d.dept_name;\n```\n\n**3. Show departments having more than 5 employees:**\n```sql\nSELECT d.dept_id, d.dept_name, COUNT(e.emp_id) AS emp_count\nFROM Department d\nJOIN Employee e ON d.dept_id = e.dept_id\nGROUP BY d.dept_id, d.dept_name\nHAVING COUNT(e.emp_id) > 5;\n```\n\n**4. Find the second highest salary:**\n```sql\nSELECT MAX(salary) AS second_highest_salary\nFROM Employee\nWHERE salary < (SELECT MAX(salary) FROM Employee);\n```\n\n**5. List departments with no employees:**\n```sql\nSELECT d.dept_id, d.dept_name\nFROM Department d\nLEFT JOIN Employee e ON d.dept_id = e.dept_id\nWHERE e.emp_id IS NULL;\n```"
    },
    {
      "id": "dbms-6m-3",
      "number": 3,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the different types of SQL joins (INNER, LEFT, RIGHT, FULL, CROSS, SELF) and subqueries (correlated and non-correlated) with examples.",
      "answer": "### 1. Types of SQL Joins\n\nSuppose `Student(id, name, dept_id)` and `Department(dept_id, dept_name)`:\n\n| Join Type | What It Returns |\n|---|---|\n| **`INNER JOIN`** | Only matching rows present in **both** tables |\n| **`LEFT JOIN`** | All rows from **left** table + matches from right (`NULL` if no match) |\n| **`RIGHT JOIN`** | All rows from **right** table + matches from left (`NULL` if no match) |\n| **`FULL OUTER JOIN`** | All rows from **both** tables (`NULL` where no match) |\n| **`CROSS JOIN`** | Cartesian product (every row of A paired with every row of B) |\n| **`SELF JOIN`** | A table joined with **itself** (e.g., Employee + Manager in same table) |\n\n**Examples:**\n```sql\n-- INNER JOIN\nSELECT s.name, d.dept_name FROM Student s\nINNER JOIN Department d ON s.dept_id = d.dept_id;\n\n-- LEFT JOIN\nSELECT s.name, d.dept_name FROM Student s\nLEFT JOIN Department d ON s.dept_id = d.dept_id;\n\n-- RIGHT JOIN\nSELECT s.name, d.dept_name FROM Student s\nRIGHT JOIN Department d ON s.dept_id = d.dept_id;\n\n-- FULL JOIN\nSELECT s.name, d.dept_name FROM Student s\nFULL OUTER JOIN Department d ON s.dept_id = d.dept_id;\n\n-- CROSS JOIN\nSELECT s.name, d.dept_name FROM Student s CROSS JOIN Department d;\n\n-- SELF JOIN (Employees and their Managers)\nSELECT e.name AS employee, m.name AS manager\nFROM Employee e LEFT JOIN Employee m ON e.manager_id = m.emp_id;\n```\n\n---\n\n### 2. Types of Subqueries\n\n1. **Non-Correlated Subquery:** Inner query runs **once** independently and passes its result to the outer query.\n```sql\nSELECT name, salary FROM Employee\nWHERE salary > (SELECT AVG(salary) FROM Employee);\n```\n\n2. **Correlated Subquery:** Inner query references a column from the outer query and runs **once per outer row**.\n```sql\nSELECT e.name, e.salary FROM Employee e\nWHERE e.salary > (\n  SELECT AVG(salary) FROM Employee WHERE dept_id = e.dept_id\n);\n```"
    },
    {
      "id": "dbms-6m-4",
      "number": 4,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain 1NF, 2NF, 3NF and BCNF with a suitable example, showing the decomposition at each step.",
      "answer": "### Normalization Step-by-Step (`1NF → 2NF → 3NF → BCNF`)\n\nConsider an unnormalized table **`ProjectReport`**:\n`ProjectReport(emp_id, emp_name, dept_id, dept_name, project_id, hours, phones)`\n\n#### Step 1: 1NF (Atomic Values, No Repeating Groups)\n- Rule: Every column must hold a single atomic value; remove multi-valued `phones`.\n- Split `phones` or store one phone per row:\n  `EmpProject(emp_id, project_id, emp_name, dept_id, dept_name, hours)` with key `(emp_id, project_id)`.\n\n#### Step 2: 2NF (Remove Partial Dependencies)\n- Rule: In 1NF, and every non-key attribute depends on the **full** composite key `(emp_id, project_id)`.\n- Problem: `emp_name`, `dept_id`, `dept_name` depend only on `emp_id` (partial dependency!).\n- **Decompose into 2 tables:**\n  1. `Employee(emp_id, emp_name, dept_id, dept_name)` *(PK: `emp_id`)*\n  2. `Assignment(emp_id, project_id, hours)` *(PK: `emp_id, project_id`)*\n\n#### Step 3: 3NF (Remove Transitive Dependencies)\n- Rule: In 2NF, and no non-key attribute depends on another non-key attribute.\n- Problem: In `Employee`, `emp_id → dept_id → dept_name` (transitive dependency!).\n- **Decompose `Employee` into:**\n  1. `Employee(emp_id, emp_name, dept_id)` *(PK: `emp_id`, FK: `dept_id`)*\n  2. `Department(dept_id, dept_name)` *(PK: `dept_id`)*\n  3. `Assignment(emp_id, project_id, hours)`\n\n#### Step 4: BCNF (Every Determinant is a Super Key)\n- Rule: For every non-trivial FD `X → Y`, `X` must be a **Super Key**.\n- Suppose in `CourseAdvisor(student, subject, professor)`:\n  - Keys: `(student, subject)` and `(student, professor)`\n  - FD: `professor → subject` (here `professor` is **not** a super key → violates BCNF even if in 3NF).\n- **Decompose into BCNF:**\n  1. `ProfSubject(professor, subject)` *(PK: `professor`)*\n  2. `StudentProf(student, professor)` *(PK: `student, professor`)*"
    },
    {
      "id": "dbms-6m-5",
      "number": 5,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain functional dependencies and attribute closure. Find the candidate key of R(A, B, C, D) with FDs A → B, B → C, C → D. Also explain insertion, deletion and update anomalies.",
      "answer": "### 1. Functional Dependencies & Attribute Closure\n- **Functional Dependency (`X → Y`):** Knowing `X` uniquely determines `Y`.\n- **Attribute Closure (`X⁺`):** The set of all attributes that can be logically determined starting from `X` using the given FDs.\n\n---\n\n### 2. Candidate Key of `R(A, B, C, D)` with `A → B, B → C, C → D`\n\n- **Step 1:** Check attributes that do **not** appear on the right-hand side (RHS) of any FD:\n  - RHS attributes = `{B, C, D}`\n  - Missing from RHS = **`A`** → `A` must be in every candidate key.\n- **Step 2:** Compute closure `A⁺`:\n  - Start: `A⁺ = {A}`\n  - Using `A → B`: `{A, B}`\n  - Using `B → C`: `{A, B, C}`\n  - Using `C → D`: `{A, B, C, D}` = all attributes of `R`!\n- **Candidate Key:** **`A`** (unique candidate key).\n\n---\n\n### 3. Database Anomalies (Problems in Unnormalized Tables)\n\n1. **Insertion Anomaly:** Cannot insert new data without unrelated dummy data (e.g., cannot add a new Department until at least one Employee joins it).\n2. **Deletion Anomaly:** Deleting one piece of data accidentally removes other valuable data (e.g., deleting the last Student in a Course also deletes the Course details).\n3. **Update Anomaly:** Same data is duplicated in many rows; updating only some rows causes inconsistent data."
    },
    {
      "id": "dbms-6m-6",
      "number": 6,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the ACID properties in detail with a bank money-transfer example.",
      "answer": "### ACID Properties in DBMS (Bank Money-Transfer Example)\n\nSuppose Account `A` (balance `₹5,000`) transfers `₹1,000` to Account `B` (balance `₹2,000`):\n- **Step 1:** `Debit A` → `A = A − 1000` (`₹4,000`)\n- **Step 2:** `Credit B` → `B = B + 1000` (`₹3,000`)\n\n```text\nStart Transaction\n   ├──► Debit A (-1000)\n   ├──► Credit B (+1000)\n   └──► COMMIT (Success)  OR  Crash/Error ──► ROLLBACK (Undo Debit A)\n```\n\n1. **Atomicity (\"All or Nothing\"):**\n   - Either both Debit and Credit complete, or neither happens.\n   - If the server crashes after Debiting `A` (before Crediting `B`), the DBMS rolls back so `₹1,000` is never lost.\n\n2. **Consistency (Rules & Totals Stay Valid):**\n   - Total money before transfer = `5000 + 2000 = ₹7,000`.\n   - Total money after transfer = `4000 + 3000 = ₹7,000`. All constraints (`balance >= 0`) remain valid.\n\n3. **Isolation (No Interference):**\n   - If another transaction checks balances mid-transfer, it does not see the half-finished state (`A=4000, B=2000`). Transactions behave as if run sequentially.\n\n4. **Durability (Permanent Storage):**\n   - Once `COMMIT` succeeds, `A = 4000` and `B = 3000` are safely stored on disk (via Write-Ahead Log) and survive power outages."
    },
    {
      "id": "dbms-6m-7",
      "number": 7,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the states of a transaction with a state diagram. Describe the concurrency problems: lost update, dirty read, non-repeatable read and phantom read.",
      "answer": "### Transaction State Diagram & States\n\n```text\n                 ┌──────────────────┐\n                 │  Partially       ├───► [ Committed ]\n[ Active ] ─────►│  Committed       │\n    │            └────────┬─────────┘\n    │                     │ (Error)\n    ▼ (Error)             ▼\n[ Failed ] ─────────► [ Aborted ]\n```\n\n1. **Active:** Transaction is running SQL statements.\n2. **Partially Committed:** Last statement finished; changes ready to be flushed to disk.\n3. **Committed:** Changes permanently saved.\n4. **Failed:** An error/crash stopped execution.\n5. **Aborted:** Changes rolled back; DB returns to original state.\n\n---\n\n### Four Concurrency Problems\n\n1. **Lost Update:** Two transactions read the same value (`bal=100`) and both update it (`T1` writes `150`, `T2` writes `80`), overwriting `T1`'s update.\n2. **Dirty Read:** `T2` reads an uncommitted value modified by `T1`; then `T1` rolls back, leaving `T2` with invalid \"dirty\" data.\n3. **Non-Repeatable Read:** `T1` reads a row (`bal=100`), `T2` updates & commits it (`bal=200`), and when `T1` re-reads the same row, it gets a different value.\n4. **Phantom Read:** `T1` runs `SELECT ... WHERE dept='IT'` (gets 5 rows); `T2` inserts & commits a new IT employee; `T1` re-runs the query and sees a new \"phantom\" 6th row."
    },
    {
      "id": "dbms-6m-8",
      "number": 8,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain partitioning (horizontal and vertical; range, list and hash) with a PostgreSQL declarative partitioning example.",
      "answer": "### Horizontal vs. Vertical Partitioning\n\n- **Horizontal Partitioning:** Splits a table **by rows** into smaller tables with the same columns (e.g., 2025 orders vs. 2026 orders).\n- **Vertical Partitioning:** Splits a table **by columns** (e.g., keeping frequently used `(id, name)` separate from large `(bio, profile_pic)`).\n\n### Three Horizontal Partitioning Strategies\n1. **Range Partitioning:** Splits rows by continuous ranges (dates, prices, IDs).\n2. **List Partitioning:** Splits rows by explicit category values (regions, statuses).\n3. **Hash Partitioning:** Uses a hash modulus (`hash(key) % N`) for uniform distribution.\n\n---\n\n### PostgreSQL Declarative Range Partitioning Example\n\n```sql\n-- 1. Parent partitioned table\nCREATE TABLE orders (\n  order_id INT,\n  order_date DATE NOT NULL,\n  amount NUMERIC\n) PARTITION BY RANGE (order_date);\n\n-- 2. Child partitions\nCREATE TABLE orders_2025 PARTITION OF orders\n  FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');\n\nCREATE TABLE orders_2026 PARTITION OF orders\n  FOR VALUES FROM ('2026-01-01') TO ('2027-01-01');\n```\n- PostgreSQL automatically routes `INSERT`s and prunes irrelevant partitions during `SELECT`."
    },
    {
      "id": "dbms-6m-9",
      "number": 9,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain advanced PostgreSQL features: JSONB, arrays, CTEs, window functions and extensions, with a SQL example for each.",
      "answer": "### Advanced PostgreSQL Features with Examples\n\n1. **`JSONB` (Binary JSON):** Stores semi-structured JSON efficiently and supports fast GIN indexing and `->>` operators.\n```sql\nSELECT data->>'city' AS city\nFROM users\nWHERE data @> '{\"role\": \"admin\"}';\n```\n\n2. **Arrays:** Stores multiple values of the same type directly inside one column.\n```sql\nCREATE TABLE posts (id SERIAL, tags TEXT[]);\nSELECT * FROM posts WHERE 'sql' = ANY(tags);\n```\n\n3. **CTEs (Common Table Expressions):** Temporary named result sets using `WITH` that make complex queries clean and readable.\n```sql\nWITH HighEarners AS (\n  SELECT name, salary FROM Employee WHERE salary > 50000\n)\nSELECT * FROM HighEarners;\n```\n\n4. **Window Functions:** Calculate aggregates/ranks across related rows **without collapsing rows** like `GROUP BY`.\n```sql\nSELECT name, dept_id, salary,\n       DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk\nFROM Employee;\n```\n\n5. **Extensions:** Add extra capabilities via `CREATE EXTENSION` (e.g., `uuid-ossp`, `pgcrypto`, `PostGIS`).\n```sql\nCREATE EXTENSION IF NOT EXISTS pgcrypto;\nSELECT gen_random_uuid();\n```"
    },
    {
      "id": "dbms-6m-10",
      "number": 10,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain microservices architecture with its components (services, API gateway, service registry, message broker). Compare it with a monolithic architecture.",
      "answer": "### Microservices Architecture & Core Components\n\n```text\n   [ Client (Web / Mobile) ]\n              │\n              ▼\n      [ API Gateway ]  (Routing, Auth, Rate Limit)\n        /     │            ▼      ▼      ▼\n   [Auth]  [Order]  [Payment]   ◄──► [ Service Registry ]\n     │        │        │\n   (DB1)    (DB2)    (DB3)       (Database-per-Service)\n              │        ▲\n              ▼        │\n        [ Message Broker ] (RabbitMQ / Kafka)\n```\n\n1. **Independent Services:** Small, focused services (Auth, Orders, Payments), each owning its own database.\n2. **API Gateway:** Single entry point for clients; handles routing, authentication, and rate limiting.\n3. **Service Registry:** Directory keeping track of live service instances and their network addresses.\n4. **Message Broker (RabbitMQ / Kafka):** Enables asynchronous event-driven communication between services.\n\n---\n\n### Microservices vs. Monolithic Architecture\n\n| Feature | Monolithic | Microservices |\n|---|---|---|\n| **Structure** | One single unified codebase | Multiple independent small services |\n| **Deployment** | Must rebuild & redeploy entire app | Deploy each service independently |\n| **Scaling** | Scale whole app together | Scale only busy services |\n| **Database** | Single shared database | Database per service |\n| **Fault Isolation** | One crash can bring down whole app | Failure in one service stays isolated |\n| **Complexity** | Simple to start and debug | Higher DevOps & network complexity |"
    },
    {
      "id": "dbms-6m-11",
      "number": 11,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain super key, candidate key, primary key, alternate key, composite key and foreign key using a Student–Course example.",
      "answer": "Consider table **`Student(student_id, roll_no, email, name, dept_id)`** and **`Course(course_id, title)`**:\n\n1. **Super Key:** Any attribute (or set of attributes) that uniquely identifies each row.\n   - *Example:* `{student_id}`, `{student_id, name}`, `{roll_no, email}`.\n\n2. **Candidate Key:** A **minimal** super key (removing any attribute breaks uniqueness).\n   - *Example:* `{student_id}`, `{roll_no}`, `{email}`.\n\n3. **Primary Key:** The **one** candidate key chosen by the designer to uniquely identify rows (`NOT NULL` + `UNIQUE`).\n   - *Example:* `student_id`.\n\n4. **Alternate Key:** All remaining candidate keys that were **not** chosen as the Primary Key.\n   - *Example:* `roll_no` and `email`.\n\n5. **Composite Key:** A key made of **two or more attributes** together when a single column isn't unique.\n   - *Example:* In `Enrollment(student_id, course_id, grade)`, the primary key is `(student_id, course_id)`.\n\n6. **Foreign Key:** An attribute in one table that references the Primary Key of another table to maintain referential integrity.\n   - *Example:* `student_id` and `course_id` inside `Enrollment` are foreign keys pointing to `Student` and `Course`."
    },
    {
      "id": "dbms-6m-12",
      "number": 12,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Draw an ER diagram for a Library Management System including a weak entity and an M:N relationship. Convert it into relational tables.",
      "answer": "### Library Management System ER Diagram\n\n- **`Member`** and **`Book`** have an **`M:N` (`BORROWS`)** relationship (one member borrows many books; one book can be borrowed by many members over time).\n- **`Book_Copy`** is a **Weak Entity** (double rectangle) identified by `copy_no` + owner **`Book`** via identifying relationship **`HAS`**.\n\n```text\n  (_member_id_)   (name)           (_isbn_)    (title)\n         \\         /                    \\       /\n       [   MEMBER   ]                  [   BOOK   ]\n             │                              │\n             │ (M)        (borrow_date)     │ (1)\n             ▼                  │           ▼\n         < BORROWS > ───────────┘      <<  HAS  >>\n             │ (N)                          │ (N)\n             └───────────► [ BOOK ]         ▼\n                                      [[ BOOK_COPY ]]\n                                            │\n                                      ( copy_no ) [dashed underline]\n```\n\n---\n\n### Conversion to Relational Tables\n\n1. **Strong Entities:**\n   - `Member(member_id PK, name, phone)`\n   - `Book(isbn PK, title, author)`\n\n2. **Weak Entity (`Book_Copy`):** Include owner's PK + partial key:\n   - `Book_Copy(isbn FK, copy_no, status, PRIMARY KEY (isbn, copy_no))`\n\n3. **M:N Relationship (`BORROWS`):** Create a junction table with both PKs + relationship attributes:\n   - `Borrow(member_id FK, isbn FK, borrow_date, return_date, PRIMARY KEY (member_id, isbn, borrow_date))`"
    },
    {
      "id": "dbms-6m-13",
      "number": 13,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "For R(A, B, C, D, E) with FDs A → B, B → C and CD → E, find the candidate key using attribute closure, identify the highest normal form and decompose the relation up to 3NF.",
      "answer": "Given **`R(A, B, C, D, E)`** with FDs: `A → B`, `B → C`, `CD → E`.\n\n### 1. Find the Candidate Key (Attribute Closure)\n- Attributes never on the RHS of any FD (`B, C, E` are on RHS): **`A` and `D`** must be in every candidate key.\n- Compute `(AD)⁺`:\n  - Start: `{A, D}`\n  - `A → B` ⇒ `{A, B, D}`\n  - `B → C` ⇒ `{A, B, C, D}`\n  - `CD → E` ⇒ `{A, B, C, D, E}` (all attributes!)\n- **Candidate Key:** **`AD`**\n- **Prime attributes:** `{A, D}` | **Non-prime attributes:** `{B, C, E}`\n\n### 2. Identify Highest Normal Form\n- `R` is in **1NF** (assuming atomic values).\n- Check **2NF:** `A → B` is a **partial dependency** because non-prime `B` depends only on `A` (a proper subset of key `AD`).\n- Therefore, the highest normal form of `R` is **1NF**.\n\n### 3. Decomposition up to 3NF\n- Remove partial & transitive dependencies while preserving FDs and lossless join:\n  1. **`R1(A, B)`** *(FD: `A → B`, PK: `A`)* — in 3NF\n  2. **`R2(B, C)`** *(FD: `B → C`, PK: `B`)* — in 3NF\n  3. **`R3(C, D, E)`** *(FD: `CD → E`, PK: `CD`)* — in 3NF\n  4. **`R4(A, D)`** *(holds Candidate Key `AD` to guarantee lossless join)* — in 3NF\n\n*(Every decomposed table is in 3NF, lossless-join, and dependency-preserving!)*"
    },
    {
      "id": "dbms-6m-14",
      "number": 14,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain lossless-join and dependency-preserving decomposition with suitable examples.",
      "answer": "### 1. Lossless-Join Decomposition\nWhen relation `R` is split into `R1` and `R2`, joining `R1 ⋈ R2` must return **only the exact original tuples** of `R` (no extra fake/spurious tuples).\n\n- **Mathematical Rule:** `(R1 ∩ R2) → R1` **OR** `(R1 ∩ R2) → R2` (the common column must be a super key in at least one table).\n- **Example:** `Emp(emp_id, name, dept)` split into:\n  - `R1(emp_id, name)` and `R2(emp_id, dept)`\n  - Common column = `emp_id`, which is a key in both → **Lossless**.\n  - *(Counter-example: splitting on `dept` when two employees share a dept creates fake combinations → Lossy!)*\n\n---\n\n### 2. Dependency-Preserving Decomposition\nEvery functional dependency `X → Y` in `R` must be enforceable inside **at least one individual decomposed table** without joining tables.\n\n- **Example:** `R(A, B, C)` with `A → B` and `B → C`:\n  - Split into `R1(A, B)` and `R2(B, C)`.\n  - `A → B` is checked inside `R1`; `B → C` is checked inside `R2`.\n  - Common attribute `B` is key of `R2` → **Both Lossless and Dependency-Preserving**!"
    },
    {
      "id": "dbms-6m-15",
      "number": 15,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the steps of query processing (parsing, translation, optimization and execution) with a neat diagram.",
      "answer": "### Steps of Query Processing\n\n```text\nSQL Query\n   │\n   ▼\n[ 1. Parser & Translator ] ──► Syntax/Schema Check ──► Relational Algebra\n                                                               │\n                                                               ▼\n[ 3. Evaluation Engine ] ◄── Best Plan ── [ 2. Query Optimizer ]\n   │                                           (Stats + Catalog)\n   ▼\nQuery Result\n```\n\n1. **Parsing & Translation:**\n   - **Parser** checks SQL syntax and verifies that tables/columns exist in the system catalog.\n   - **Translator** converts the SQL query into an internal **Relational Algebra** expression tree.\n\n2. **Query Optimization:**\n   - A query can be executed in many ways (e.g., Sequential Scan vs. Index Scan, Hash Join vs. Nested Loop Join).\n   - The **Cost-Based Optimizer** uses table statistics (row counts, histograms, indexes) to estimate I/O & CPU cost and picks the **fastest execution plan**.\n\n3. **Execution (Evaluation Engine):**\n   - Takes the chosen physical execution plan, accesses data pages/indexes on disk or buffer pool, applies filters/joins/sorts, and streams the final output rows back to the user."
    },
    {
      "id": "dbms-6m-16",
      "number": 16,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "For the schema `Student(student_id, name, marks, course_id)` and `Course(course_id, course_name)`, write SQL queries to:\n1. Display each student with the course name.\n2. Find students scoring above the average marks.\n3. Find the topper of each course using a correlated subquery.\n4. Count the students in each course.\n5. List courses with no students.",
      "answer": "### SQL Queries for `Student` & `Course`\n\n**1. Display each student with the course name:**\n```sql\nSELECT s.student_id, s.name, c.course_name\nFROM Student s\nJOIN Course c ON s.course_id = c.course_id;\n```\n\n**2. Find students scoring above the average marks:**\n```sql\nSELECT student_id, name, marks\nFROM Student\nWHERE marks > (SELECT AVG(marks) FROM Student);\n```\n\n**3. Find the topper of each course using a correlated subquery:**\n```sql\nSELECT s.name, s.course_id, s.marks\nFROM Student s\nWHERE s.marks = (\n  SELECT MAX(s2.marks)\n  FROM Student s2\n  WHERE s2.course_id = s.course_id\n);\n```\n\n**4. Count the students in each course:**\n```sql\nSELECT c.course_id, c.course_name, COUNT(s.student_id) AS student_count\nFROM Course c\nLEFT JOIN Student s ON c.course_id = s.course_id\nGROUP BY c.course_id, c.course_name;\n```\n\n**5. List courses with no students:**\n```sql\nSELECT c.course_id, c.course_name\nFROM Course c\nLEFT JOIN Student s ON c.course_id = s.course_id\nWHERE s.student_id IS NULL;\n```"
    },
    {
      "id": "dbms-6m-17",
      "number": 17,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain indexing in DBMS. Compare B-tree and hash indexes, and state when an index should not be used.",
      "answer": "### Indexing in DBMS\nAn **Index** is an auxiliary data structure that maps search keys to row locations so the DBMS can locate rows in `O(log n)` or `O(1)` time instead of scanning the entire table (`O(n)`).\n\n### B-Tree Index vs. Hash Index\n\n| Feature | B-Tree Index (Balanced Tree) | Hash Index |\n|---|---|---|\n| **Best Queries** | Exact match (`=`), **ranges (`<`, `>`, `BETWEEN`)**, `ORDER BY`, `LIKE 'abc%'` | **Exact equality (`=`) only** |\n| **Lookup Speed** | `O(log n)` | `O(1)` average |\n| **Ordering** | Keeps keys sorted | Unordered (cannot sort or do ranges) |\n| **Default in PostgreSQL** | **Yes** | No |\n\n### When an Index Should NOT Be Used\n1. **Very small tables:** A sequential scan is faster than reading an index + table.\n2. **Write-heavy tables:** Frequent `INSERT`/`UPDATE`/`DELETE` statements become slow because every index must be maintained.\n3. **Low-cardinality columns:** Columns with very few unique values (e.g., `gender` or `is_active` boolean) don't filter enough rows.\n4. **Columns rarely used in `WHERE`, `JOIN`, or `ORDER BY`:** Wastes disk and RAM."
    },
    {
      "id": "dbms-6m-18",
      "number": 18,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain lock-based concurrency control, Two-Phase Locking (2PL) and Strict 2PL. How are deadlocks detected and prevented?",
      "answer": "### Lock-Based Concurrency Control\nUses **Shared (`S`) locks** for reading and **Exclusive (`X`) locks** for writing so conflicting operations don't corrupt data.\n\n### Two-Phase Locking (2PL) & Strict 2PL\n- **2PL Protocol** divides every transaction into two phases:\n  1. **Growing Phase:** Transaction acquires locks (`S` or `X`); cannot release any lock.\n  2. **Shrinking Phase:** Transaction releases locks; cannot acquire any new lock.\n  - *Guarantees conflict serializability.*\n- **Strict 2PL:** Holds all **Exclusive (`X`) locks until `COMMIT` or `ABORT`**, preventing **dirty reads** and **cascading rollbacks**.\n\n---\n\n### Deadlock Detection & Prevention\n\n1. **Deadlock Detection (Wait-For Graph):**\n   - DBMS builds a directed graph (`T1 → T2` if `T1` waits for a lock held by `T2`).\n   - If a **cycle** is found, DBMS picks one transaction as a **victim**, aborts/rolls it back, and frees its locks.\n2. **Deadlock Prevention:**\n   - **Lock Ordering:** Always acquire locks in a fixed global order.\n   - **Wait-Die / Wound-Wait:** Uses transaction timestamps so older/younger transactions never form a circular wait.\n   - **Lock Timeouts:** Automatically abort a transaction that waits too long."
    },
    {
      "id": "dbms-6m-19",
      "number": 19,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain database clustering. Compare active-active and active-passive clusters, and describe failover.",
      "answer": "### Database Clustering\n**Database Clustering** groups multiple database servers (nodes) together to provide **high availability**, **fault tolerance**, and **load distribution**.\n\n### Active-Active vs. Active-Passive Clusters\n\n| Feature | Active-Active Cluster | Active-Passive Cluster |\n|---|---|---|\n| **How nodes work** | **All nodes** handle live read/write traffic simultaneously | **One Active** primary handles traffic; **Passive** standby stays idle/syncing |\n| **Load Balancing** | Built-in across all active nodes | No write balancing (standby waits) |\n| **Failover Speed** | Instant (other nodes already live) | Needs brief failover switch to standby |\n| **Complexity & Cost** | Higher (needs conflict sync) | Simpler and easier to maintain |\n\n### Failover\n**Failover** is the automatic (or manual) process of switching database traffic from a **failed primary node** to a **healthy standby node**:\n1. Cluster monitor detects primary heartbeat failure.\n2. Standby node (kept updated via replication) is promoted to the new **Primary**.\n3. Clients/Load Balancer reconnect to the new Primary with minimal downtime."
    },
    {
      "id": "dbms-6m-20",
      "number": 20,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain sharding strategies (range, hash and directory-based) with their advantages and challenges.",
      "answer": "### Sharding Strategies\n\n**Sharding** splits a huge database horizontally across **multiple independent servers (shards)**.\n\n1. **Range-Based Sharding:**\n   - Splits rows by value ranges (e.g., `user_id 1–1M → Shard 1`, `1M–2M → Shard 2`).\n   - *Pros:* Easy range queries. *Cons:* Hotspots if recent IDs get most traffic.\n\n2. **Hash-Based Sharding:**\n   - Uses `hash(shard_key) % N` to assign rows to shards.\n   - *Pros:* Even data distribution (avoids hotspots). *Cons:* Adding/removing shards requires expensive re-hashing; range queries hit all shards.\n\n3. **Directory-Based (Lookup) Sharding:**\n   - A central lookup service maps each key to its exact shard ID.\n   - *Pros:* Very flexible; easy to move individual tenants. *Cons:* Lookup table can become a bottleneck or single point of failure.\n\n### Challenges of Sharding\n- **Cross-shard JOINs** are slow and complex.\n- **Distributed transactions** (2PC / Sagas) are hard to maintain.\n- **Rebalancing data** when adding new servers requires careful migration."
    },
    {
      "id": "dbms-6m-21",
      "number": 21,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Consider an `Employees` table containing `employee_id`, `employee_name`, `department_id` and `salary`.\n1. Write an SQL query to retrieve employees whose salary is greater than 30,000.\n2. Write an SQL query to display employees department-wise in descending order of salary.\n3. Explain how query optimization can improve the execution of these queries.",
      "answer": "### SQL Queries & Optimization on `Employees`\n\n**1. Retrieve employees with salary > 30,000:**\n```sql\nSELECT employee_id, employee_name, department_id, salary\nFROM Employees\nWHERE salary > 30000;\n```\n\n**2. Display employees department-wise in descending order of salary:**\n```sql\nSELECT department_id, employee_id, employee_name, salary\nFROM Employees\nORDER BY department_id ASC, salary DESC;\n```\n\n**3. How Query Optimization Improves Execution:**\n- **Index Selection:** Instead of scanning all rows (**Sequential Scan**, `O(n)`), the optimizer uses a B-tree index on `salary` or `(department_id, salary)` (**Index Scan**, `O(log n)`).\n- **Avoids Expensive Sorting:** A composite index on `(department_id, salary DESC)` returns rows already sorted, skipping the slow in-memory/disk sort step.\n- **Cost Estimation:** Uses table statistics (`EXPLAIN ANALYZE`) to pick the lowest CPU/disk I/O execution plan."
    },
    {
      "id": "dbms-6m-22",
      "number": 22,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the different types of constraints supported by PostgreSQL (PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL and CHECK) with suitable SQL examples. Also explain why constraints are important for maintaining data integrity.",
      "answer": "### PostgreSQL Constraints with Examples\n\n```sql\nCREATE TABLE Employees (\n  emp_id   INT PRIMARY KEY,                              -- 1. PRIMARY KEY\n  email    VARCHAR(100) UNIQUE NOT NULL,                 -- 2. UNIQUE & 3. NOT NULL\n  salary   NUMERIC CHECK (salary > 0),                   -- 4. CHECK\n  dept_id  INT REFERENCES Departments(dept_id)           -- 5. FOREIGN KEY\n);\n```\n\n1. **`PRIMARY KEY`:** Uniquely identifies every row (`UNIQUE + NOT NULL`).\n2. **`FOREIGN KEY`:** Links to a Primary Key in another table (`Departments`), preventing orphan records (referential integrity).\n3. **`UNIQUE`:** Ensures no two rows have the same value (e.g., duplicate `email`).\n4. **`NOT NULL`:** Forbids missing (`NULL`) values in mandatory columns.\n5. **`CHECK`:** Enforces a custom condition on column values (e.g., `salary > 0`).\n\n### Why Constraints are Important for Data Integrity\n- **Database-level safety:** Even if an application bug or manual SQL query tries to insert bad data, the database rejects it immediately.\n- **Prevents corrupt links:** Foreign keys ensure an employee cannot belong to a non-existent department.\n- **Clean, trustworthy data:** Keeps business rules consistent across all apps sharing the database."
    },
    {
      "id": "dbms-6m-23",
      "number": 23,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the SQL isolation levels and state which concurrency problems each level prevents.",
      "answer": "### SQL Isolation Levels & Prevented Concurrency Problems\n\n**Four Concurrency Problems:**\n- **Dirty Read:** Reading uncommitted changes that may roll back.\n- **Non-Repeatable Read:** Re-reading a row returns a different value due to another transaction's update.\n- **Phantom Read:** Re-running a `WHERE` query returns new rows inserted by another transaction.\n\n| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Notes |\n|---|---|---|---|---|\n| **Read Uncommitted** | Possible | Possible | Possible | Lowest isolation, fastest |\n| **Read Committed** | **Prevented** | Possible | Possible | Default in PostgreSQL |\n| **Repeatable Read** | **Prevented** | **Prevented** | Possible (Prevented in PG MVCC) | Snapshot of row values |\n| **Serializable** | **Prevented** | **Prevented** | **Prevented** | Strictest; behaves like serial execution |"
    },
    {
      "id": "dbms-6m-24",
      "number": 24,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain database clustering and its working with a suitable real-world example. Also describe the role of replication, load balancing and failover in database clustering.",
      "answer": "### Database Clustering & How It Works\n\n```text\n          [ Application Servers ]\n                    │\n                    ▼\n          [  Load Balancer  ]\n          /                          ▼ (Writes)          ▼ (Reads)\n  [ Primary DB ] ═══════► [ Standby / Replica DB ]\n                   Replication\n             (Auto-Failover if Primary fails)\n```\n\n**Real-World Example (E-Commerce Checkout System):**\nDuring a festive flash sale on Amazon/Flipkart, thousands of users browse products (`SELECT`) and place orders (`INSERT`). A single DB server would crash or slow down, so a **cluster** of primary + replica nodes handles the load and stays online 24×7.\n\n### Role of Key Components\n1. **Replication:** Continuously copies every write (`INSERT/UPDATE/DELETE`) from the Primary node to Standby/Replica nodes so all nodes stay in sync.\n2. **Load Balancing:** Routes write traffic to the Primary and distributes heavy read queries (`SELECT` product catalogs) across multiple Replicas.\n3. **Failover:** Monitors node health; if the Primary crashes, automatically promotes an up-to-date Standby to Primary so the store stays online."
    },
    {
      "id": "dbms-6m-25",
      "number": 25,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Consider an `Employees` table containing `employee_id`, `employee_name`, `department_id` and `salary`.\n1. Write an SQL query to calculate the average salary of each department.\n2. Write an SQL query to retrieve employees whose salary is greater than the average salary of their respective departments.\n3. Explain how a correlated subquery works in the above query.",
      "answer": "### SQL Queries & Correlated Subquery on `Employees`\n\n**1. Calculate the average salary of each department:**\n```sql\nSELECT department_id, AVG(salary) AS avg_salary\nFROM Employees\nGROUP BY department_id;\n```\n\n**2. Retrieve employees earning more than their own department's average:**\n```sql\nSELECT e.employee_id, e.employee_name, e.department_id, e.salary\nFROM Employees e\nWHERE e.salary > (\n  SELECT AVG(e2.salary)\n  FROM Employees e2\n  WHERE e2.department_id = e.department_id\n);\n```\n\n**3. How the Correlated Subquery Works:**\n1. The outer query picks one employee row `e` (say, `department_id = 10`, `salary = 60,000`).\n2. It passes `e.department_id` (`10`) into the inner query.\n3. The inner query computes `AVG(salary)` **only for department `10`** (say, `50,000`).\n4. Outer `WHERE` compares `60,000 > 50,000` (`TRUE` → employee is included).\n5. This repeats row by row for every employee in the outer table."
    },
    {
      "id": "dbms-6m-26",
      "number": 26,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "What is Concurrency control in DBMS? Explain shared locks and exclusive locks with suitable examples. Also describe how locking helps maintain data consistency.",
      "answer": "### Concurrency Control in DBMS\n**Concurrency Control** coordinates multiple transactions running at the same time so they do not interfere with each other or leave the database in an inconsistent state.\n\n### Shared Lock (`S-Lock`) vs. Exclusive Lock (`X-Lock`)\n\n| Feature | Shared Lock (`S-Lock`) | Exclusive Lock (`X-Lock`) |\n|---|---|---|\n| **Purpose** | Reading data (`SELECT`) | Writing/updating data (`UPDATE`, `DELETE`, `INSERT`) |\n| **Multiple Holders?** | **Yes** (many readers can share `S-Lock`) | **No** (only 1 transaction can hold `X-Lock`) |\n| **Blocks Others?** | Blocks `X-Lock` requests | Blocks both `S-Lock` and `X-Lock` |\n\n**Examples:**\n- *Shared Lock:* Two users checking the same train seat availability simultaneously (`S-Lock` on `seat_12` allowed for both).\n- *Exclusive Lock:* One user booking `seat_12` acquires `X-Lock` so nobody else can read uncommitted booking state or double-book the same seat.\n\n### How Locking Maintains Data Consistency\n- Prevents **Lost Updates** (only one writer updates a row at a time).\n- Prevents **Dirty Reads** (under Strict 2PL, `X-Lock` is held until `COMMIT` or `ROLLBACK`).\n- Ensures concurrent transactions produce the same valid result as running them **one after another** (serializability)."
    }
  ],
  "samplePapers": []
};
