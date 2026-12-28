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
      "explanation": "A Common Table Expression (CTE) is declared using the WITH clause (or WITH RECURSIVE for recursive queries) before the main SELECT/INSERT/UPDATE/DELETE statement.",
      "memoryTip": "CTE always opens with WITH cte_name AS (...) — think 'WITH a temporary table, run this query'."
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
      "explanation": "CONCAT(str1, str2, ...) joins two or more strings into one (in PostgreSQL, CONCAT ignores NULL arguments, whereas the || operator returns NULL if any operand is NULL).",
      "memoryTip": "CONCAT = CONCATenate strings; SUBSTRING slices, TRIM strips spaces, LENGTH counts characters."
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
      "explanation": "The 'pg' (node-postgres) package is the standard PostgreSQL client for Node.js, whereas mongoose is for MongoDB, express is an HTTP web framework, and nodemon auto-restarts dev servers.",
      "memoryTip": "pg = PostGreSQL driver for Node.js; mongoose = MongoDB."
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
      "explanation": "SELECT DISTINCT eliminates duplicate rows from the query result set; UNIQUE is a table constraint rather than a query deduplication keyword.",
      "memoryTip": "DISTINCT deduplicates SELECT output; UNIQUE enforces uniqueness on a column in CREATE TABLE."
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
      "explanation": "DENSE_RANK() assigns identical ranks to tied rows and increments by 1 without gaps (1, 2, 2, 3), whereas RANK() leaves gaps (1, 2, 2, 4) and ROW_NUMBER() assigns unique sequential integers.",
      "memoryTip": "DENSE = packed tightly with NO gaps (1, 2, 2, 3); RANK skips numbers after ties (1, 2, 2, 4)."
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
      "explanation": "Parameterized queries ($1, $2 in node-postgres) bind user values separately from the SQL command structure, preventing injected input from being parsed as SQL code.",
      "memoryTip": "Never concatenate user input into SQL strings — always pass placeholders ($1, $2) with a values array."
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
      "explanation": "GRANT and REVOKE are Data Control Language (DCL) commands that manage user privileges; INSERT is DML, COMMIT is TCL, and TRUNCATE is DDL.",
      "memoryTip": "DCL = Data Control = permissions (GRANT, REVOKE); TCL = COMMIT, ROLLBACK, SAVEPOINT."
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
      "explanation": "PostgreSQL listens on TCP port 5432 by default (MySQL defaults to 3306, MongoDB to 27017, and HTTP alt/app servers commonly use 8080).",
      "memoryTip": "5-4-3-2 countdown = PostgreSQL (5432); MySQL = 3306; MongoDB = 27017."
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
      "explanation": "SERIAL (along with SMALLSERIAL/BIGSERIAL) creates an integer column backed by an auto-incrementing sequence default in PostgreSQL.",
      "memoryTip": "SERIAL auto-wires a PostgreSQL sequence (nextval); modern SQL standard also supports GENERATED AS IDENTITY."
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
      "explanation": "Microservices remain loosely coupled by communicating exclusively over well-defined APIs (REST/gRPC) or asynchronous message brokers rather than sharing database tables.",
      "memoryTip": "Never query another microservice's database directly — integrate only through APIs or events."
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
      "explanation": "EXPLAIN displays the planner's estimated execution plan for a query, and EXPLAIN ANALYZE additionally runs the query to report actual timings and row counts.",
      "memoryTip": "EXPLAIN = estimated plan; EXPLAIN ANALYZE = actually executes and measures real cost/time."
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
      "explanation": "Horizontal scaling (scaling out) adds more server machines to distribute load, whereas vertical scaling (scaling up) upgrades CPU/RAM/disk on a single machine.",
      "memoryTip": "Horizontal = scale OUT (more servers side-by-side); Vertical = scale UP (bigger hardware on one box)."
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
      "explanation": "Isolation ensures concurrent transactions execute without observing each other's uncommitted intermediate state, behaving as if serialized.",
      "memoryTip": "ACID: A=All-or-nothing, C=Constraints valid, I=Isolated concurrent runs, D=Durable on disk."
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
      "explanation": "CREATE INDEX creates a B-tree index by default in PostgreSQL, which supports equality (=), range (<, >, BETWEEN), and sorting (ORDER BY) queries.",
      "memoryTip": "No USING clause in CREATE INDEX → PostgreSQL defaults to B-tree."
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
      "explanation": "In Chen ER notation, a weak entity (which lacks a full primary key and depends on an owner entity) is drawn as a double rectangle.",
      "memoryTip": "Weak = Double lines: double rectangle (weak entity), double diamond (identifying relationship)."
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
      "explanation": "LEFT JOIN (LEFT OUTER JOIN) returns every row from the left table along with matching rows from the right table, filling unmatched right columns with NULL.",
      "memoryTip": "LEFT JOIN keeps 100% of LEFT rows; unmatched RIGHT columns become NULL."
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
      "explanation": "In three-tier architecture, Tier 1 is the Presentation layer (client), Tier 2 (middle tier) is the Application server (business logic), and Tier 3 is the Database server.",
      "memoryTip": "3-Tier stack: Client/UI (1) → Application Server (2, middle) → Database Server (3)."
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
      "explanation": "A monolithic application packages UI, business logic, and data-access modules into a single tightly coupled codebase and deployable artifact.",
      "memoryTip": "Mono = ONE single codebase, build, and deployment unit."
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
      "explanation": "Eliminating partial dependencies (where a non-prime attribute depends on only part of a composite candidate key) from a 1NF relation achieves Second Normal Form (2NF).",
      "memoryTip": "1NF = Atomic, 2NF = No Partial dependency, 3NF = No Transitive dependency, BCNF = Every determinant is a super key."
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
      "explanation": "Microservices allow individual business capabilities to be built, deployed, and scaled independently according to their specific load.",
      "memoryTip": "Microservices' core win: independent deployment, independent scaling, and fault isolation."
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
      "explanation": "Range partitioning divides rows into contiguous intervals such as months, quarters, or years, enabling fast partition pruning for date-range queries.",
      "memoryTip": "Dates/ordered numbers → Range; discrete categories → List; uniform distribution → Hash."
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
      "explanation": "Two-Phase Locking (2PL) begins with the Growing phase (acquiring locks without releasing any), followed by the Shrinking phase (releasing locks without acquiring new ones).",
      "memoryTip": "2PL order: Grow first (acquire only), Shrink second (release only) — never acquire after releasing."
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
      "explanation": "Query processing begins with parsing (lexical/syntax check and schema validation) and translation into relational algebra before optimization and execution.",
      "memoryTip": "Query pipeline: Parse & Translate → Optimize → Execute → Return rows."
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
      "explanation": "UNION ALL concatenates results from two SELECT queries while preserving all duplicate rows, whereas UNION performs deduplication.",
      "memoryTip": "UNION drops duplicates; UNION ALL keeps ALL rows (and skips the sort/dedup cost)."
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
      "explanation": "A dirty read occurs when a transaction reads data written by another transaction that has not yet committed and might later roll back.",
      "memoryTip": "Dirty = uncommitted read; Non-repeatable = re-read row changed; Phantom = new rows appeared in range."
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
      "explanation": "UPDATE modifies existing row data and is a DML (Data Manipulation Language) command, whereas CREATE, DROP, and ALTER are DDL commands.",
      "memoryTip": "DML touches rows (SELECT, INSERT, UPDATE, DELETE); DDL changes schema (CREATE, ALTER, DROP, TRUNCATE)."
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
      "explanation": "Indexes accelerate SELECT lookups and joins by avoiding full table scans, but add maintenance overhead to INSERT, UPDATE, and DELETE operations.",
      "memoryTip": "Indexes = faster reads, slower writes, plus extra disk/RAM storage."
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
      "explanation": "Logical data independence allows modifying the conceptual (logical) schema without requiring changes to external views or application programs.",
      "memoryTip": "Logical independence shields apps from conceptual schema changes; Physical shields conceptual schema from storage changes."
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
      "explanation": "Durability guarantees that once a transaction commits, its changes persist permanently on non-volatile storage even after power loss or system crashes.",
      "memoryTip": "Durability = survives crashes via Write-Ahead Logging (WAL) flushed to disk on COMMIT."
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
      "explanation": "A CHECK constraint enforces a boolean predicate on column or row values (for example, CHECK (salary > 0)) during INSERT and UPDATE.",
      "memoryTip": "CHECK (condition) = custom boolean validation rule at the database layer."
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
      "explanation": "Sharding horizontally partitions rows of a large table across multiple independent database servers (shards) to achieve horizontal scale-out.",
      "memoryTip": "Partitioning = splits a table on ONE server; Sharding = splits rows across MULTIPLE servers."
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
      "explanation": "JSONB stores JSON data in a decomposed binary format in PostgreSQL, enabling faster query execution and GIN indexing.",
      "memoryTip": "JSONB = Binary JSON — slower write parse once, much faster reads + GIN indexable."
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
      "explanation": "Database clustering links multiple database nodes to achieve high availability (automatic failover) and horizontal read/load scalability.",
      "memoryTip": "Cluster = multiple DB nodes for High Availability (failover) + Scalability (load balancing)."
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
      "explanation": "VACUUM removes dead tuple versions left by MVCC updates/deletes so PostgreSQL can reuse that internal table space (VACUUM FULL rewrites the table to return space to the OS).",
      "memoryTip": "MVCC updates/deletes leave dead tuples → VACUUM reclaims internal space and prevents XID wraparound."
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
      "explanation": "Write-Ahead Logging (WAL) records transaction changes to a durable disk log before modifying data pages, enabling UNDO (Atomicity) and REDO (Durability) after crashes.",
      "memoryTip": "WAL = Write log BEFORE data pages → UNDO guarantees Atomicity, REDO guarantees Durability."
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
      "explanation": "First Normal Form (1NF) requires every attribute domain to contain only atomic (indivisible) values, eliminating repeating groups and multi-valued cells.",
      "memoryTip": "1NF = 1 atomic value per cell, no repeating columns or comma-separated lists."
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
      "explanation": "Boyce-Codd Normal Form (BCNF) requires that for every non-trivial functional dependency X → Y, the determinant X must be a super key (a candidate key or superset of one).",
      "memoryTip": "BCNF is strict 3NF: LHS of every non-trivial FD must be a super key (no prime-RHS exception)."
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
      "explanation": "COMMIT ends the current transaction and permanently persists all its changes to the database, making them visible to other transactions.",
      "memoryTip": "COMMIT saves forever; ROLLBACK undoes; SAVEPOINT marks a partial rollback point."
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
      "explanation": "A candidate key is a minimal super key: it uniquely identifies every tuple, and removing any attribute from it destroys uniqueness.",
      "memoryTip": "Super key = unique (may contain extras); Candidate key = minimal super key (zero redundant attributes)."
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
      "explanation": "A DBMS centralizes and normalizes data with integrity constraints, reducing uncontrolled data redundancy and inconsistency compared to flat file systems.",
      "memoryTip": "DBMS advantages over flat files: less redundancy, data integrity, concurrency control, crash recovery, security."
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
      "explanation": "A correlated subquery references one or more columns from the outer query and is logically evaluated once for each candidate row of the outer query.",
      "memoryTip": "Correlated = linked to outer query columns (runs per outer row); non-correlated runs independently once."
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
      "explanation": "The Database-per-Service pattern gives each microservice private ownership of its data store, ensuring loose coupling, independent schema evolution, and polyglot persistence.",
      "memoryTip": "Database-per-Service prevents hidden schema coupling across microservice teams."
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
      "explanation": "A consumer acknowledgement (ACK) notifies RabbitMQ that the message was successfully processed so the broker can safely remove it from the queue.",
      "memoryTip": "Manual ACK guarantees at-least-once delivery — unacked messages get re-queued if a worker crashes."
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
      "explanation": "An M:N relationship cannot be stored with a single foreign key without violating 1NF, so it is mapped to a separate junction (bridge) table holding foreign keys to both entities.",
      "memoryTip": "1:N → FK on the N side; M:N → new junction table containing both primary keys as foreign keys."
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
      "explanation": "PostgreSQL is an Object-Relational Database Management System (ORDBMS), extending standard relational SQL with user-defined types, table inheritance, arrays, JSONB, and extensions.",
      "memoryTip": "PostgreSQL = ORDBMS (Object-Relational), not a pure key-value or graph NoSQL store."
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
      "explanation": "HAVING filters grouped results after GROUP BY and aggregate functions are computed, whereas WHERE filters individual rows prior to grouping.",
      "memoryTip": "SQL execution order: FROM → WHERE (rows) → GROUP BY → HAVING (groups) → SELECT → ORDER BY."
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
      "explanation": "GIN (Generalized Inverted Index) maps composite elements (JSONB keys/values, array items, full-text lexemes) to row locations for fast containment and text searches.",
      "memoryTip": "GIN = JSONB, arrays, full-text search; B-tree = scalar comparisons; BRIN = huge sorted time-series tables."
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
      "explanation": "The Saga pattern manages distributed transactions across microservices as a sequence of local transactions paired with compensating transactions to undo work on failure.",
      "memoryTip": "Saga = local commits + compensating rollbacks (orchestration or choreography) instead of blocking 2PC."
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
      "explanation": "A deadlock occurs when two or more transactions form a circular wait, each holding locks needed by the next transaction in the cycle.",
      "memoryTip": "Deadlock = cycle in the Wait-For Graph (T1 waits for T2 while T2 waits for T1)."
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
      "explanation": "A relation is in Third Normal Form (3NF) if it is in 2NF and contains no transitive dependency of a non-prime attribute on a candidate key.",
      "memoryTip": "3NF kills transitive chains (Key → Non-key A → Non-key B) while staying in 2NF."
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
      "explanation": "In RabbitMQ (AMQP), producers never write directly to queues; they publish messages to an Exchange, which routes them to bound queues using routing keys/rules.",
      "memoryTip": "RabbitMQ path: Producer → Exchange (direct/topic/fanout/headers) → Binding → Queue → Consumer."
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
      "explanation": "Read replicas asynchronously or synchronously copy changes from the primary database to distribute heavy SELECT/read workloads across multiple nodes.",
      "memoryTip": "Primary = writes; Read Replicas = scale SELECT traffic (never treat replicas as a backup replacement)."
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
      "explanation": "NOW() (and standard SQL CURRENT_TIMESTAMP) returns the current transaction start date and time with time zone in PostgreSQL; GETDATE() is SQL Server and SYSDATE is Oracle.",
      "memoryTip": "PostgreSQL uses NOW(); SQL Server uses GETDATE(); Oracle uses SYSDATE."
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
      "explanation": "PostgreSQL uses Multi-Version Concurrency Control (MVCC), maintaining tuple snapshots so readers never block writers and writers never block readers.",
      "memoryTip": "MVCC = snapshot versions per row so SELECTs don't lock out UPDATEs and vice versa."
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
      "explanation": "An API Gateway provides a single entry point for external clients, handling request routing, authentication, rate limiting, SSL termination, and response aggregation.",
      "memoryTip": "API Gateway = single front door for routing, auth, throttling, and hiding internal service topology."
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
      "explanation": "In Chen ER notation, a multivalued attribute (such as multiple phone numbers for one person) is drawn as a double oval, while a dashed oval denotes a derived attribute.",
      "memoryTip": "Double oval = Multivalued (many values); Dashed oval = Derived (computed, e.g., age from DOB)."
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
      "explanation": "Message brokers like Apache Kafka and RabbitMQ decouple sender and receiver asynchronously via topics/queues, whereas REST, HTTP GET, and standard gRPC calls are synchronous request-response.",
      "memoryTip": "Sync (wait for reply) = REST/HTTP/gRPC; Async (event queue/stream) = Kafka/RabbitMQ."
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
      "explanation": "PostgreSQL stored procedures (introduced in v11, supporting internal COMMIT/ROLLBACK) are invoked with CALL proc_name(...), whereas functions are invoked using SELECT.",
      "memoryTip": "PostgreSQL: CALL invokes a Procedure; SELECT invokes a Function."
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
      "explanation": "A Foreign Key enforces referential integrity by ensuring that every non-NULL foreign key value matches an existing Primary Key (or Unique Key) value in the referenced parent table.",
      "memoryTip": "Primary Key = Entity Integrity; Foreign Key = Referential Integrity (no orphan child references)."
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
      "explanation": "A standard SQL view is a virtual table defined by a stored SELECT query that dynamically computes rows from base tables without physically duplicating data (unlike a materialized view).",
      "memoryTip": "View = saved virtual SELECT query (no stored rows); Materialized View = physically cached snapshot."
    }
  ],
  "threeMarks": [
    {
      "id": "dbms-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Define entity, attribute and relationship in the ER model.",
      "answer": "In the **Entity-Relationship (ER) Model**:\n\n- **Entity:** A distinguishable real-world object or concept about which data is stored (e.g., `Student`, `Course`). An entity set is represented by a **rectangle**.\n- **Attribute:** A property or characteristic describing an entity or relationship (e.g., `roll_no`, `name`, `age`). Represented by an **oval** (key attribute underlined).\n- **Relationship:** A meaningful association among two or more entities (e.g., `Student` *enrolls in* `Course`). Represented by a **diamond**.",
      "studyGuide": {
        "concept": "The ER model is a high-level blueprint of a database before writing SQL tables. Entities become tables (nouns), attributes become columns (adjectives/properties), and relationships become foreign keys or junction tables (verbs connecting nouns).",
        "memoryTrick": "ER = Noun-Adjective-Verb: Entity (Rectangle) + Attribute (Oval) + Relationship (Diamond).",
        "relatedQuestions": [
          "Q: What are the types of attributes in an ER model? — Simple/composite, single-valued/multivalued (double oval), stored/derived (dashed oval), and key (underlined).",
          "Q: What is the degree of a relationship? — Number of participating entity sets: unary (1), binary (2), or ternary (3).",
          "Q: Differentiate between an entity and an entity set. — An entity is one specific instance (e.g., Student #101), while an entity set is the collection of all similar entities (`Student`)."
        ]
      }
    },
    {
      "id": "dbms-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between a strong entity and a weak entity.",
      "answer": "| Feature | Strong Entity | Weak Entity |\n|---|---|---|\n| **Primary Key** | Has its own complete Primary Key | Has only a partial key (discriminator, dashed underline); full PK = owner PK + partial key |\n| **Existence** | Independent; exists on its own | Existence-dependent on an identifying (owner) entity |\n| **ER Symbol** | Single rectangle (`[ Entity ]`) | Double rectangle (`[[ Weak Entity ]]`) |\n| **Relationship** | Regular single diamond | Double diamond (identifying relationship) with total participation |\n| **Example** | `Employee`, `Order` | `Dependent` of an Employee, `Order_Item` |",
      "studyGuide": {
        "concept": "A strong entity can stand alone and be identified by its own ID (like an Employee with `emp_id`). A weak entity makes sense only in the context of its owner (like an Employee's `Dependent` or an Order's `Line_Item`), so its table must borrow the owner's primary key as part of its composite key.",
        "memoryTrick": "Weak = Double border everywhere: double rectangle, double diamond, double participation line, dashed partial key.",
        "relatedQuestions": [
          "Q: How is a weak entity converted into a relational table? — Create a table containing all its attributes plus the owner's primary key as a foreign key; the composite PK is `(owner_pk, partial_key)`.",
          "Q: What is a discriminator (partial key)? — An attribute (e.g., `copy_no` or `dependent_name`) that distinguishes weak entities belonging to the same owner.",
          "Q: Why does a weak entity always have total participation? — Every weak entity instance must be linked to an existing owner entity to exist and be identified."
        ]
      }
    },
    {
      "id": "dbms-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between DELETE, TRUNCATE and DROP.",
      "answer": "| Feature | DELETE | TRUNCATE | DROP |\n|---|---|---|---|\n| **Command Type** | DML | DDL | DDL |\n| **Scope Removed** | Specific rows (`WHERE`) or all rows | All rows in the table (keeps schema) | Entire table schema, data, indexes, and constraints |\n| **WHERE Clause** | Supported | Not supported | Not supported |\n| **Rollback** | Fully rollbackable in a transaction | Transaction-safe in PostgreSQL; auto-commits in MySQL/Oracle | Transaction-safe in PostgreSQL; auto-commits in MySQL/Oracle |\n| **Speed & Triggers** | Slower (logs row-by-row; fires row triggers) | Faster (deallocates pages; skips row triggers) | Instant removal of table metadata |",
      "studyGuide": {
        "concept": "DELETE carefully removes selected rows one by one like erasing entries from a notebook. TRUNCATE rips out every filled page at once while keeping the empty notebook cover (table structure) ready to reuse. DROP throws the entire notebook in the trash so the table no longer exists.",
        "memoryTrick": "D-T-D = Rows (DML) → Empty Shell (DDL) → Destroyed Table (DDL).",
        "relatedQuestions": [
          "Q: Does TRUNCATE reset auto-increment/SERIAL counters? — In PostgreSQL, only when `TRUNCATE table RESTART IDENTITY` is specified; MySQL resets `AUTO_INCREMENT` automatically.",
          "Q: Why is TRUNCATE blocked when another table has a foreign key referencing it? — Because TRUNCATE does not check rows individually; in PostgreSQL you must include referencing tables or use `CASCADE`.",
          "Q: Which command can be rolled back in PostgreSQL? — All three (`DELETE`, `TRUNCATE`, and `DROP`) are transactional inside a `BEGIN ... ROLLBACK` block in PostgreSQL."
        ]
      }
    },
    {
      "id": "dbms-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between the WHERE and HAVING clauses.",
      "answer": "| Feature | WHERE Clause | HAVING Clause |\n|---|---|---|\n| **Purpose** | Filters **individual rows** | Filters **aggregated groups** |\n| **Execution Order** | Applied **before** `GROUP BY` | Applied **after** `GROUP BY` |\n| **Aggregate Functions** | Cannot use `COUNT()`, `SUM()`, `AVG()` directly | Allows aggregate functions (e.g., `HAVING COUNT(*) > 5`) |\n| **Compatibility** | Works with `SELECT`, `UPDATE`, `DELETE` | Used with `SELECT` (typically with `GROUP BY`) |\n| **Example** | `WHERE salary > 30000` | `HAVING AVG(salary) > 30000` |",
      "studyGuide": {
        "concept": "Think of a SQL query as an assembly line: WHERE inspects raw individual rows at the entrance and discards non-matching rows before grouping happens. GROUP BY then bundles the surviving rows into buckets, and HAVING inspects each bucket's summary (like count or average) to keep or discard whole groups.",
        "memoryTrick": "Execution order: FROM → WHERE (rows) → GROUP BY → HAVING (groups) → SELECT → ORDER BY.",
        "relatedQuestions": [
          "Q: Can a single SQL query contain both WHERE and HAVING? — Yes; WHERE filters rows first (faster, reduces grouping work), and HAVING filters the resulting groups.",
          "Q: Why is filtering a non-aggregate column better in WHERE than in HAVING? — WHERE eliminates rows early and can use indexes before expensive grouping runs.",
          "Q: Can HAVING be used without GROUP BY? — Yes; the entire result set is treated as one single group (e.g., `SELECT COUNT(*) FROM emp HAVING COUNT(*) > 10`)."
        ]
      }
    },
    {
      "id": "dbms-3m-5",
      "number": 5,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between INNER JOIN and LEFT JOIN.",
      "answer": "| Feature | INNER JOIN | LEFT JOIN (LEFT OUTER JOIN) |\n|---|---|---|\n| **Rows Returned** | Only rows with a **matching key in both** tables | **All rows from the left table** plus matching rows from the right table |\n| **Unmatched Left Rows** | Excluded from output | Included with `NULL` in right-table columns |\n| **Result Size** | At most matching pairs (smaller or equal) | Always at least as many rows as the left table |\n| **Use Case** | List students currently enrolled in a course | List all students, including those with no enrollment yet (`WHERE right.id IS NULL` finds unmatched) |",
      "studyGuide": {
        "concept": "INNER JOIN is the intersection of two tables—a row survives only if it finds a partner on the other side. LEFT JOIN protects every row of the left table: if a match exists on the right, columns are joined; if not, the left row is still kept with NULL placeholders on the right.",
        "memoryTrick": "INNER = Intersection only; LEFT = all Left rows + matching Right (else NULL).",
        "relatedQuestions": [
          "Q: How do you find rows in Table A that have no match in Table B using a join? — Use `LEFT JOIN` followed by `WHERE b.key IS NULL` (an anti-join pattern).",
          "Q: What happens if you put a filter on the right table in WHERE vs ON in a LEFT JOIN? — Filtering a right-table column in `WHERE` (other than `IS NULL`) turns the LEFT JOIN into an INNER JOIN.",
          "Q: Differentiate between LEFT JOIN and FULL OUTER JOIN. — FULL OUTER JOIN preserves unmatched rows from both left and right tables, padding missing columns with NULL on either side."
        ]
      }
    },
    {
      "id": "dbms-3m-6",
      "number": 6,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is normalization? Why is it needed?",
      "answer": "**Normalization** is the systematic process of structuring relational tables and dependencies (through normal forms `1NF → 2NF → 3NF → BCNF`) to minimize data duplication and ensure logical data organization.\n\n**Why it is needed:**\n1. **Eliminates Redundancy:** Avoids storing the same fact across multiple rows, saving storage.\n2. **Prevents Anomalies:** Eliminates **Insertion**, **Update**, and **Deletion** anomalies.\n3. **Ensures Data Integrity:** Guarantees consistent values when records are modified.\n4. **Cleaner Schema Design:** Produces modular, extensible tables that are easier to maintain.",
      "studyGuide": {
        "concept": "When unrelated facts are jammed into one flat table (like repeating a department's name and address on every employee row), changing one fact requires updating dozens of rows and deleting an employee can accidentally erase a department. Normalization splits facts so each real-world entity is stored once in its own table.",
        "memoryTrick": "Normalization kills R-I-U-D: Redundancy + Insertion, Update, and Deletion anomalies.",
        "relatedQuestions": [
          "Q: What is denormalization and when is it used? — Intentionally re-introducing controlled redundancy (fewer joins) to speed up read-heavy analytics or reporting queries.",
          "Q: What is the trade-off of over-normalizing a database? — More tables mean more JOIN operations at query time, which can add CPU/I/O overhead for complex reads.",
          "Q: What are the two desirable properties of any normalization decomposition? — Lossless-join decomposition (mandatory) and dependency preservation."
        ]
      }
    },
    {
      "id": "dbms-3m-7",
      "number": 7,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Define 2NF and 3NF.",
      "answer": "- **Second Normal Form (2NF):**\n  A relation is in 2NF if it is in **1NF** and has **no partial dependency**—every non-prime attribute must be functionally dependent on the *entire* candidate key, not on a proper subset of a composite candidate key.\n  *Example:* In `(student_id, course_id, student_name)`, `student_id → student_name` violates 2NF.\n- **Third Normal Form (3NF):**\n  A relation is in 3NF if it is in **2NF** and has **no transitive dependency**—no non-prime attribute depends on another non-prime attribute (i.e., for every non-trivial `X → Y`, either `X` is a super key or `Y` is a prime attribute).\n  *Example:* In `(emp_id, dept_id, dept_name)`, `emp_id → dept_id → dept_name` violates 3NF.",
      "studyGuide": {
        "concept": "2NF only comes into play when a table has a composite (multi-column) candidate key—it ensures every non-key column describes the whole key pair, not just one half of it. 3NF goes one step further and forbids chains where a non-key column determines another non-key column, ensuring every column depends on 'the key, the whole key, and nothing but the key'.",
        "memoryTrick": "1NF = Atomic, 2NF = the WHOLE key (no partial), 3NF = NOTHING BUT the key (no transitive).",
        "relatedQuestions": [
          "Q: If a table in 1NF has only single-attribute candidate keys, is it automatically in 2NF? — Yes, because a single-column key has no non-empty proper subset, so partial dependency is impossible.",
          "Q: What is the formal definition of 3NF? — For every non-trivial FD `X → Y`, either `X` is a super key OR every attribute in `Y` is a prime attribute.",
          "Q: How does BCNF tighten 3NF? — BCNF drops the 'or Y is a prime attribute' exception; every non-trivial determinant `X` must strictly be a super key."
        ]
      }
    },
    {
      "id": "dbms-3m-8",
      "number": 8,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a functional dependency? Give an example.",
      "answer": "A **Functional Dependency (`X → Y`)** is a constraint between two attribute sets `X` (determinant) and `Y` (dependent) in a relation `R`, stating that `X` uniquely determines `Y`.\n\n- **Formal Rule:** For any two tuples `t1` and `t2` in `R`, if `t1[X] = t2[X]`, then `t1[Y] = t2[Y]`.\n- **Example:** In `Student(student_id, name, dept)`:\n  `student_id → name` and `student_id → dept` (two rows with the same `student_id` must share the same `name` and `dept`, though `name → student_id` does not hold).",
      "studyGuide": {
        "concept": "A functional dependency is a data rule describing cause-and-effect between columns: knowing the left-hand column(s) guarantees you can look up exactly one value on the right-hand side. Importantly, FDs come from real-world business semantics, not just from inspecting one small sample of rows.",
        "memoryTrick": "X → Y means 'Same X forces Same Y' (X = Determinant, Y = Dependent).",
        "relatedQuestions": [
          "Q: What is a trivial functional dependency? — `X → Y` where `Y ⊆ X` (for example, `{student_id, name} → name`), which always holds regardless of data.",
          "Q: Name Armstrong's three primary inference axioms. — Reflexivity (`Y ⊆ X ⇒ X → Y`), Augmentation (`X → Y ⇒ XZ → YZ`), and Transitivity (`X → Y, Y → Z ⇒ X → Z`).",
          "Q: What is a full functional dependency? — `X → Y` where removing any single attribute from `X` breaks the dependency."
        ]
      }
    },
    {
      "id": "dbms-3m-9",
      "number": 9,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Define the ACID properties.",
      "answer": "**ACID** defines four properties that guarantee reliable database transaction processing:\n\n1. **Atomicity (All or Nothing):** Either all operations in a transaction succeed and commit, or none take effect (rolled back on failure).\n2. **Consistency:** A transaction transforms the database from one valid state to another while preserving all constraints and business rules.\n3. **Isolation:** Concurrent transactions execute without interfering with or viewing each other's uncommitted changes.\n4. **Durability:** Once committed, changes persist permanently on disk (via WAL) even after power loss or system crashes.",
      "studyGuide": {
        "concept": "ACID is the contract a relational database makes so money transfers, ticket bookings, and inventory updates never corrupt data even when thousands of users act simultaneously or the power cord is pulled mid-query. Recovery logs enforce Atomicity and Durability, constraints enforce Consistency, and locking/MVCC enforces Isolation.",
        "memoryTrick": "A = All-or-nothing, C = Constraints hold, I = Independent parallel runs, D = Disk-permanent.",
        "relatedQuestions": [
          "Q: Which DBMS component enforces Atomicity and Durability? — The Recovery Manager using Write-Ahead Logging (WAL) for UNDO and REDO.",
          "Q: Which component enforces Isolation? — The Concurrency Control Manager using locking (Strict 2PL) or MVCC.",
          "Q: How does BASE differ from ACID in distributed NoSQL systems? — BASE prioritizes Basically Available, Soft state, and Eventual consistency over strict immediate consistency."
        ]
      }
    },
    {
      "id": "dbms-3m-10",
      "number": 10,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is an index? Differentiate between clustered and non-clustered indexes.",
      "answer": "An **Index** is an auxiliary lookup structure (typically a B-tree) that accelerates `SELECT` retrieval by mapping key values to row locations without scanning the whole table.\n\n| Feature | Clustered Index | Non-Clustered Index |\n|---|---|---|\n| **Physical Order** | Sorts and stores actual table rows in index key order | Separate structure holding key values + row pointers |\n| **Count per Table** | At most **1** per table | **Multiple** allowed per table |\n| **Range Lookup** | Faster (sequential leaf scan, no extra hop) | Requires an extra heap/row-pointer lookup |\n| **Extra Storage** | Minimal (data lives in leaf pages) | Requires separate disk space for index tree |",
      "studyGuide": {
        "concept": "A clustered index is like a printed dictionary where the words themselves are physically arranged in alphabetical order—you can only sort the whole book one way. A non-clustered index is like the back-of-the-book index with page numbers pointing to where topics appear, so you can have many indexes for the same book.",
        "memoryTrick": "Clustered = Dictionary (1 physical order); Non-Clustered = Back-of-book index (many pointers).",
        "relatedQuestions": [
          "Q: Does PostgreSQL natively maintain clustered indexes automatically? — No; PostgreSQL indexes are non-clustered (pointing to heap tuples), though `CLUSTER table USING idx` performs a one-time physical reorder.",
          "Q: What is a covering index (Index-Only Scan)? — A non-clustered index that contains all columns needed by a query so the DBMS never has to visit the base table heap.",
          "Q: Why is a clustered index ideal for range queries? — Matching records sit contiguously on adjacent disk pages, minimizing random disk I/O."
        ]
      }
    },
    {
      "id": "dbms-3m-11",
      "number": 11,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "State two disadvantages of creating too many indexes.",
      "answer": "Creating excessive indexes degrades overall database performance in the following ways:\n\n1. **Slower Write Operations (Write Amplification):** Every `INSERT`, `UPDATE` (on indexed columns), and `DELETE` must update both the base table and **every affected index**, increasing CPU, disk I/O, and WAL logging.\n2. **High Disk & Memory Overhead:** Each index consumes additional disk space and competes for RAM inside the database buffer cache, evicting hot data pages.\n3. **Higher Planning Overhead:** The query optimizer must evaluate more candidate index paths during query planning.",
      "studyGuide": {
        "concept": "Every index is a redundant sorted copy of selected columns that the DBMS must keep strictly synchronized on every write. While readers benefit from quick lookups, adding 15 indexes to a write-heavy table forces every single insert to rewrite 15 separate B-trees and eats valuable RAM cache.",
        "memoryTrick": "Too many indexes hurt W-S-P: Writes slow down, Storage/RAM bloats, Planner works harder.",
        "relatedQuestions": [
          "Q: On which columns should you avoid creating an index? — Low-cardinality columns (e.g., boolean/gender), very small tables, and frequently updated columns rarely used in WHERE/JOIN.",
          "Q: How can you identify unused indexes in PostgreSQL? — Query `pg_stat_user_indexes` and inspect `idx_scan = 0`.",
          "Q: What is a partial index in PostgreSQL and how does it reduce index overhead? — An index with a `WHERE` clause (e.g., `WHERE status = 'pending'`) that indexes only a small subset of rows."
        ]
      }
    },
    {
      "id": "dbms-3m-12",
      "number": 12,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Explain COMMIT, ROLLBACK and SAVEPOINT.",
      "answer": "**Transaction Control Language (TCL)** commands manage transaction boundaries and recovery:\n\n- **`COMMIT`:** Permanently saves all changes made during the current transaction and ends it.\n- **`ROLLBACK`:** Undoes uncommitted changes and restores the database to the last committed state (or to a named savepoint).\n- **`SAVEPOINT`:** Creates a named intermediate checkpoint within a transaction allowing partial undo via `ROLLBACK TO savepoint_name`.\n\n```sql\nBEGIN;\nUPDATE accounts SET bal = bal - 500 WHERE id = 1;\nSAVEPOINT sp1;\nUPDATE accounts SET bal = bal + 500 WHERE id = 99;\nROLLBACK TO sp1; -- undoes only second update\nCOMMIT;\n```",
      "studyGuide": {
        "concept": "Think of a transaction like editing a document: COMMIT hits 'Save permanently', ROLLBACK hits 'Discard all unsaved edits', and SAVEPOINT drops a named undo bookmark mid-session so you can rewind only the last mistake without losing earlier valid work.",
        "memoryTrick": "COMMIT = Save all, ROLLBACK = Undo all, SAVEPOINT = Mid-transaction bookmark for partial undo.",
        "relatedQuestions": [
          "Q: Can you ROLLBACK a transaction after executing COMMIT? — No; once committed, changes are durable and require a compensating transaction to reverse.",
          "Q: What does `RELEASE SAVEPOINT sp1` do in PostgreSQL? — Removes the savepoint marker while keeping all changes made after it.",
          "Q: Which command starts an explicit transaction block in PostgreSQL? — `BEGIN` or `START TRANSACTION`."
        ]
      }
    },
    {
      "id": "dbms-3m-13",
      "number": 13,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a transaction? Name its states.",
      "answer": "A **Transaction** is a single logical unit of work consisting of one or more database read/write operations (e.g., debiting one account and crediting another) that executes atomically.\n\n**Five Transaction States:**\n1. **Active:** Initial state while statements are executing.\n2. **Partially Committed:** Final statement has executed; changes are ready to be flushed to disk.\n3. **Committed:** Changes are permanently written and cannot be undone.\n4. **Failed:** Normal execution cannot proceed due to an error, constraint violation, or crash.\n5. **Aborted:** Transaction is rolled back, restoring the database to its pre-transaction state.",
      "studyGuide": {
        "concept": "A transaction lives through a strict lifecycle so the DBMS always knows whether to finish saving or roll everything back. The 'Partially Committed' state is the crucial handoff moment where SQL execution is done, yet a power failure before disk flush can still push the transaction into Failed → Aborted.",
        "memoryTrick": "A-P-C / F-A: Active → Partially Committed → Committed (happy path), or → Failed → Aborted (error path).",
        "relatedQuestions": [
          "Q: What options does the DBMS have after a transaction enters the Aborted state? — Either restart the transaction (if aborted by system error/deadlock) or kill it (if caused by internal logic/constraint error).",
          "Q: Why is the Partially Committed state needed? — Because completing the last SQL statement in RAM does not guarantee durability until WAL/commit records are flushed to disk.",
          "Q: What is the Terminated state? — The final cleanup state entered after a transaction is either Committed or Aborted."
        ]
      }
    },
    {
      "id": "dbms-3m-14",
      "number": 14,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is database clustering?",
      "answer": "**Database Clustering** connects multiple database servers (nodes) into a coordinated group that operates as a single logical database system.\n\n- **High Availability & Failover:** If the primary node fails, a standby/replica node automatically takes over with minimal downtime.\n- **Load Balancing & Scalability:** Incoming read queries (or read/write workloads in active-active setups) are spread across nodes.\n- **Data Replication:** Keeps cluster nodes synchronized via synchronous or asynchronous replication.",
      "studyGuide": {
        "concept": "Running a critical database on one server creates a single point of failure and a throughput ceiling. Clustering links multiple database machines together so traffic can be shared and another healthy machine immediately steps in if hardware crashes.",
        "memoryTrick": "Clustering delivers H-L-R: High availability (failover), Load balancing, and Replication.",
        "relatedQuestions": [
          "Q: Differentiate between active-active and active-passive database clusters. — Active-active serves live traffic on all nodes simultaneously; active-passive serves on one primary while standby waits for failover.",
          "Q: What is split-brain in database clustering? — A network partition where two nodes both believe they are the primary and accept conflicting writes; prevented via quorum/fencing.",
          "Q: What is the difference between clustering and sharding? — Clustering replicates full data across nodes for HA/read scaling; sharding splits distinct subsets of rows across nodes."
        ]
      }
    },
    {
      "id": "dbms-3m-15",
      "number": 15,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between partitioning and sharding.",
      "answer": "| Feature | Partitioning | Sharding |\n|---|---|---|\n| **Server Scope** | Splits a large table within a **single database server** | Distributes data slices across **multiple independent servers** |\n| **Primary Goal** | Faster queries (partition pruning) and easier table maintenance | Horizontal scale-out of storage and write/read throughput |\n| **Scaling Type** | Single-node optimization (vertical scale) | Distributed horizontal scaling |\n| **Complexity** | Low; handled natively by the DBMS (e.g., PostgreSQL declarative partitioning) | High; requires shard routing, cross-shard joins, and rebalancing |",
      "studyGuide": {
        "concept": "Partitioning is like dividing a giant filing cabinet into labeled drawers by year inside one room—everything stays on one server, making lookups and old-data cleanup faster. Sharding moves those drawers into completely separate buildings (servers) so no single machine runs out of CPU, RAM, or disk.",
        "memoryTrick": "Partitioning = 1 server, many sub-tables; Sharding = Many servers, horizontal slices.",
        "relatedQuestions": [
          "Q: Can partitioning be vertical as well as horizontal? — Yes; horizontal splits rows while vertical splits columns, whereas sharding specifically refers to horizontal partitioning across servers.",
          "Q: What is partition pruning? — The query optimizer skips scanning partitions whose bounds cannot match the `WHERE` predicate.",
          "Q: Name one PostgreSQL extension used for distributed sharding. — Citus transforms PostgreSQL into a horizontally sharded distributed database."
        ]
      }
    },
    {
      "id": "dbms-3m-16",
      "number": 16,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a shard key? Why is its choice important?",
      "answer": "- **Shard Key:** A column (or set of columns) whose value determines **which shard (server)** stores a given row (e.g., `user_id`, `tenant_id`, or `region`).\n- **Why Its Choice Is Critical:**\n  1. **Uniform Load Distribution:** A high-cardinality shard key distributes rows and queries evenly across all shards.\n  2. **Avoids Hotspots:** A skewed or monotonically increasing key (e.g., `created_date`) overloads one shard while others stay idle.\n  3. **Query Locality & Immutability:** Aligning the shard key with common `WHERE` filters avoids slow scatter-gather queries, and immutable keys prevent costly row migration.",
      "studyGuide": {
        "concept": "The shard key acts like a postal ZIP code that decides which server owns every row. Pick a balanced, immutable key that matches how your app queries data (like `tenant_id`), and queries hit a single fast server; pick a bad key (like today's date), and 100% of new traffic slams one single server.",
        "memoryTrick": "Good Shard Key = H-E-I: High cardinality, Even distribution (no hotspots), Immutable.",
        "relatedQuestions": [
          "Q: What is a scatter-gather query in a sharded database? — A query without the shard key in its `WHERE` clause that must broadcast to every shard and merge results, hurting latency.",
          "Q: Why is `country` often a poor shard key? — Skewed user populations (e.g., 70% in one country) create a massive hot shard.",
          "Q: How does consistent hashing help hash-based sharding? — It minimizes the fraction of keys that must move when adding or removing a shard server."
        ]
      }
    },
    {
      "id": "dbms-3m-17",
      "number": 17,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Name the types of partitioning (range, list, hash) with one line each.",
      "answer": "Three horizontal partitioning strategies (supported via `PARTITION BY RANGE / LIST / HASH` in PostgreSQL):\n\n1. **Range Partitioning:** Divides rows into contiguous intervals of a key (e.g., `order_date` split by year `2025`, `2026`).\n2. **List Partitioning:** Assigns rows based on explicit discrete values (e.g., `region IN ('North', 'South')`).\n3. **Hash Partitioning:** Applies a hash function modulus (`hash(key) % N`) to distribute rows uniformly when no natural range or category exists.",
      "studyGuide": {
        "concept": "Choosing a partition strategy depends on the shape of your partition column: continuous timelines or numeric brackets fit Range, fixed enum categories fit List, and random IDs that just need equal bucket sizes fit Hash.",
        "memoryTrick": "Range = Dates/Numbers, List = Categories/Regions, Hash = Even random spread.",
        "relatedQuestions": [
          "Q: What happens in PostgreSQL if an inserted row does not match any Range or List partition? — PostgreSQL raises an error unless a `DEFAULT` partition has been defined.",
          "Q: What is sub-partitioning (composite partitioning)? — Partitioning a child partition further (e.g., Range by year, then Hash by `user_id`).",
          "Q: Why is Range partitioning popular for log tables? — Dropping an expired month's partition (`DROP TABLE logs_2024_01`) is instant compared to a massive `DELETE`."
        ]
      }
    },
    {
      "id": "dbms-3m-18",
      "number": 18,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is PostgreSQL? Name two of its key features.",
      "answer": "**PostgreSQL** is an open-source, standards-compliant **Object-Relational Database Management System (ORDBMS)** widely used for reliable transactional and analytical workloads.\n\n**Two Key Features:**\n1. **MVCC & Full ACID Compliance:** Multi-Version Concurrency Control allows concurrent reads and writes without readers blocking writers, backed by WAL durability.\n2. **Rich Data Types & Extensibility:** Natively supports `JSONB`, arrays, `UUID`, range types, advanced indexes (`GIN`, `GiST`, `BRIN`), and pluggable extensions (e.g., `PostGIS`).",
      "studyGuide": {
        "concept": "PostgreSQL combines rock-solid relational ACID transactions with semi-structured capabilities like JSONB and geospatial extensions. Its ORDBMS architecture lets developers define custom types, functions, and index methods without leaving SQL.",
        "memoryTrick": "PostgreSQL = Open-source ORDBMS famous for MVCC + ACID + JSONB/Extensions.",
        "relatedQuestions": [
          "Q: What is the default port and default index type of PostgreSQL? — Port `5432` and `B-tree` index.",
          "Q: Why is PostgreSQL called object-relational instead of purely relational? — It supports custom data types, table inheritance, array columns, and user-defined operators/functions.",
          "Q: What is the default transaction isolation level in PostgreSQL? — `READ COMMITTED`."
        ]
      }
    },
    {
      "id": "dbms-3m-19",
      "number": 19,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "State the purpose of VACUUM in PostgreSQL.",
      "answer": "**`VACUUM`** is a PostgreSQL maintenance command that cleans up **dead tuples** (obsolete row versions left behind by `UPDATE` and `DELETE` under MVCC).\n\n- **Reclaims Internal Space:** Marks dead tuple space reusable for future writes without blocking normal reads/writes (unlike `VACUUM FULL`, which locks and rewrites the table to return disk space to the OS).\n- **Prevents XID Wraparound:** Freezes old transaction IDs to prevent data visibility corruption.\n- **Refreshes Statistics:** `VACUUM ANALYZE` updates planner statistics for accurate query plans.",
      "studyGuide": {
        "concept": "In PostgreSQL's MVCC design, updating or deleting a row never overwrites it in place—it marks the old version 'dead' and writes a new version so ongoing readers keep seeing a consistent snapshot. Without VACUUM (normally run automatically by autovacuum), dead rows accumulate, bloating tables and slowing scans.",
        "memoryTrick": "MVCC creates dead tuples → VACUUM reclaims space internally, freezes XIDs, and updates stats.",
        "relatedQuestions": [
          "Q: Differentiate between `VACUUM` and `VACUUM FULL`. — Regular `VACUUM` runs concurrently and marks space reusable inside PostgreSQL; `VACUUM FULL` takes an exclusive lock and compacts the file back to the OS.",
          "Q: What is the `autovacuum` daemon in PostgreSQL? — A background process that automatically runs `VACUUM` and `ANALYZE` when dead tuples exceed configured thresholds.",
          "Q: Why does PostgreSQL face Transaction ID (XID) wraparound? — Because PostgreSQL uses 32-bit transaction IDs (~4 billion limit); VACUUM freezes old committed tuples before IDs wrap around."
        ]
      }
    },
    {
      "id": "dbms-3m-20",
      "number": 20,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between JSON and JSONB in PostgreSQL.",
      "answer": "| Feature | JSON | JSONB |\n|---|---|---|\n| **Storage Format** | Exact plain-text copy of input | Decomposed **binary** format |\n| **Write Speed** | Faster insert (minimal validation only) | Slightly slower insert (parses into binary once) |\n| **Query Speed** | Slower (re-parses text on every query) | **Significantly faster** processing and lookups |\n| **Indexing** | No GIN index support | Supports **GIN indexes** (`@>`, `?`, `?&`) |\n| **Whitespace & Keys** | Preserves whitespace, key order, and duplicates | Strips whitespace; deduplicates keys (keeps last) |",
      "studyGuide": {
        "concept": "JSON stores your exact text string verbatim, so PostgreSQL has to re-read and parse the text every single time you query a field inside it. JSONB parses the JSON once into an efficient binary tree on write, letting you index nested fields with GIN and query them rapidly—making JSONB the default choice for production.",
        "memoryTrick": "JSON = raw text echo; JSONB = Binary, Better queries, GIN-indexable.",
        "relatedQuestions": [
          "Q: When might plain `JSON` be preferred over `JSONB`? — Only when you must preserve exact formatting, whitespace, key order, or duplicate keys (e.g., raw audit/webhook payloads).",
          "Q: What is the difference between `->` and `->>` operators in PostgreSQL? — `->` extracts a JSON/JSONB object field; `->>` extracts the field value as plain `TEXT`.",
          "Q: Which index type accelerates `@>` containment queries on JSONB? — A `GIN` index (`CREATE INDEX ON tbl USING GIN (data)`)."
        ]
      }
    },
    {
      "id": "dbms-3m-21",
      "number": 21,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Name four index types supported by PostgreSQL.",
      "answer": "Four index types supported by PostgreSQL:\n\n1. **B-tree (Default):** Balanced tree ideal for equality (`=`), range queries (`<`, `>`, `BETWEEN`), prefix `LIKE 'abc%'`, and `ORDER BY`.\n2. **Hash:** Optimized strictly for exact equality (`=`) comparisons; does not support sorting or ranges.\n3. **GIN (Generalized Inverted Index):** Indexes composite/multi-value types such as `JSONB`, arrays, and full-text search (`tsvector`).\n4. **BRIN (Block Range Index):** Ultra-compact index storing min/max values per disk block range; ideal for massive append-only time-series/log tables.",
      "studyGuide": {
        "concept": "PostgreSQL does not force every data type into a B-tree. Match the index to your access pattern: B-tree for general columns, Hash for pure equality, GIN when a single column holds many searchable items (JSONB/arrays/text), and BRIN when billions of rows arrive naturally sorted by timestamp.",
        "memoryTrick": "B-H-G-B: B-tree (default/ranges), Hash (`=` only), GIN (JSONB/arrays/text), BRIN (giant sorted logs).",
        "relatedQuestions": [
          "Q: What is a GiST index in PostgreSQL used for? — Generalized Search Tree (`GiST`) handles geometric/geospatial (`PostGIS`), nearest-neighbor, and overlapping range queries.",
          "Q: Why is a BRIN index orders of magnitude smaller than a B-tree? — It stores only one min/max summary per range of disk pages (default 128 pages) instead of one entry per row.",
          "Q: Which operator class does a Hash index NOT accelerate? — Range operators (`<`, `>`, `BETWEEN`) and `ORDER BY` sorting."
        ]
      }
    },
    {
      "id": "dbms-3m-22",
      "number": 22,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "State the purpose of EXPLAIN ANALYZE in PostgreSQL.",
      "answer": "**`EXPLAIN ANALYZE`** executes a SQL statement in PostgreSQL and displays both the **query planner's chosen execution plan** and **actual runtime execution statistics**.\n\n- **Plan Visibility:** Reveals scan methods (`Seq Scan` vs. `Index Scan`), join algorithms (`Hash Join`, `Nested Loop`), and sort nodes.\n- **Actual vs. Estimated Metrics:** Reports real execution time (ms), actual row counts vs. planner estimates, and loop counts—helping pinpoint missing indexes or stale statistics.\n- **Safety Note:** Because it genuinely executes the query, wrap `INSERT`/`UPDATE`/`DELETE` inside `BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`.",
      "studyGuide": {
        "concept": "Plain `EXPLAIN` only shows PostgreSQL's best guess before running the query. Adding `ANALYZE` actually runs the query with a stopwatch attached to every step so you can see where time was truly spent and spot bad row estimates caused by outdated table statistics.",
        "memoryTrick": "EXPLAIN = Guess only; EXPLAIN ANALYZE = Actually runs + real ms & rows (rollback DML!).",
        "relatedQuestions": [
          "Q: What extra insight does `EXPLAIN (ANALYZE, BUFFERS)` provide? — It reports shared buffer cache hits vs. physical disk reads for each plan node.",
          "Q: What does a huge gap between estimated rows and actual rows indicate? — Outdated table statistics (fix with `ANALYZE table_name`) or correlated columns needing extended statistics.",
          "Q: When is a Sequential Scan faster than an Index Scan? — On small tables or when a query returns a large percentage of the table's rows."
        ]
      }
    },
    {
      "id": "dbms-3m-23",
      "number": 23,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Define microservices architecture.",
      "answer": "**Microservices Architecture** is an architectural style that structures an application as a suite of **small, loosely coupled, independently deployable services** organized around business capabilities.\n\n- **Single Business Responsibility:** Each service owns one domain (e.g., Auth, Orders, Payments).\n- **Private Data Ownership:** Typically follows the **Database-per-Service** pattern.\n- **Lightweight Communication & Autonomy:** Services communicate over APIs (`REST`/`gRPC`) or message brokers (`Kafka`/`RabbitMQ`) and can be scaled, updated, and isolated independently.",
      "studyGuide": {
        "concept": "Instead of building one giant tangled application where a small bug or traffic spike affects everything, microservices split the system into mini-applications with clear team boundaries. Each service owns its own code and database and talks to peers over well-defined network contracts.",
        "memoryTrick": "Microservices = Small business domains + Private DB + API/Event messaging + Independent deploy/scale.",
        "relatedQuestions": [
          "Q: What is polyglot persistence in microservices? — Each microservice chooses the database technology best suited to its workload (e.g., PostgreSQL for Orders, Redis for Sessions, Elasticsearch for Search).",
          "Q: Name two major challenges of microservices architecture. — Distributed transaction management (requiring Sagas/eventual consistency) and operational/network complexity.",
          "Q: How do microservices avoid tight database coupling? — By enforcing the Database-per-Service pattern and banning cross-service table queries."
        ]
      }
    },
    {
      "id": "dbms-3m-24",
      "number": 24,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is the role of an API gateway?",
      "answer": "An **API Gateway** serves as the **single unified entry point** for all external client requests (web, mobile, third-party apps) into a microservices backend.\n\n**Key Roles:**\n1. **Request Routing:** Maps client endpoints to the appropriate internal microservice instances.\n2. **Authentication & Security:** Centralizes JWT/OAuth validation, API keys, and SSL termination.\n3. **Rate Limiting & Caching:** Throttles abusive traffic and caches frequent responses to protect backend services.\n4. **Response Aggregation & Logging:** Combines multi-service payloads and centralizes request monitoring.",
      "studyGuide": {
        "concept": "Without an API Gateway, mobile and web apps would have to know the URLs of 20 internal microservices and re-implement authentication and rate-limiting everywhere. The API Gateway acts like a hotel concierge—clients talk to one front desk, which checks credentials and forwards each request to the right internal team.",
        "memoryTrick": "API Gateway = R-A-R-A front door: Routing, Auth, Rate-limiting, Aggregation.",
        "relatedQuestions": [
          "Q: What is the Backend-for-Frontend (BFF) pattern? — Deploying separate API Gateways tailored specifically for web, mobile, or IoT clients instead of one generic gateway.",
          "Q: Why can an API Gateway become a risk if not designed carefully? — It can act as a single point of failure or latency bottleneck unless deployed redundantly and kept free of heavy business logic.",
          "Q: Name two popular API Gateway tools. — Kong, NGINX, AWS API Gateway, or Envoy."
        ]
      }
    },
    {
      "id": "dbms-3m-25",
      "number": 25,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Give two differences between monolithic and microservices architecture.",
      "answer": "| Feature | Monolithic Architecture | Microservices Architecture |\n|---|---|---|\n| **Codebase & Deployment** | Single unified codebase deployed as one artifact | Multiple small services built and deployed independently |\n| **Scaling** | Entire application must be scaled together | Individual high-load services scale independently |\n| **Data Management** | Typically one shared relational database | Database-per-Service (loose data coupling) |\n| **Fault Isolation** | An unhandled crash can bring down the entire system | Failures remain isolated within one service |",
      "studyGuide": {
        "concept": "A monolith bundles every feature into one box—it is fast to build, test, and debug early on, but becomes hard to scale and deploy as teams grow. Microservices break that box into independent services that scale and fail separately, at the cost of network latency and distributed-systems complexity.",
        "memoryTrick": "Monolith = 1 codebase, 1 DB, all-or-nothing scale; Microservices = independent deploy, scale, DB, and failure isolation.",
        "relatedQuestions": [
          "Q: When is a monolithic architecture better than microservices? — For small teams, MVPs, or simple domains where distributed-systems overhead would slow development down.",
          "Q: What is the Strangler Fig pattern? — Incrementally migrating a monolith to microservices by routing one feature at a time to new services behind an API gateway.",
          "Q: Why are transactions simpler in a monolith than in microservices? — A monolith uses single-database ACID transactions, while microservices require distributed patterns like Sagas."
        ]
      }
    },
    {
      "id": "dbms-3m-26",
      "number": 26,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between a super key and a candidate key.",
      "answer": "| Feature | Super Key | Candidate Key |\n|---|---|---|\n| **Definition** | Any attribute set that uniquely identifies every tuple in a relation | A **minimal** super key (no proper subset is a super key) |\n| **Redundant Attributes** | May contain extra unnecessary attributes | Contains **zero** redundant attributes |\n| **Relationship** | Every candidate key is a super key | Only minimal super keys qualify as candidate keys |\n| **Example (`Student`)** | `{id}`, `{id, name}`, `{id, email}`, `{email, age}` | `{id}`, `{email}` |",
      "studyGuide": {
        "concept": "Think of a super key as any combination of columns strong enough to uniquely identify a person—even if it includes extra junk like `(student_id, name, age)`. A candidate key trims off every unnecessary column until removing even one remaining column breaks uniqueness.",
        "memoryTrick": "Candidate Key = Minimal Super Key (Super = may have extra baggage; Candidate = leanest unique set).",
        "relatedQuestions": [
          "Q: If a relation has `n` attributes and 1 single-attribute candidate key, how many super keys does it have? — `2^(n-1)` super keys (the key plus any subset of the remaining `n-1` attributes).",
          "Q: What is a prime attribute? — Any attribute that belongs to at least one candidate key.",
          "Q: How is the primary key chosen from candidate keys? — The database designer picks one minimal, stable, non-NULL candidate key; the remaining ones become alternate keys."
        ]
      }
    },
    {
      "id": "dbms-3m-27",
      "number": 27,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between a primary key and a foreign key.",
      "answer": "| Feature | Primary Key | Foreign Key |\n|---|---|---|\n| **Purpose** | Uniquely identifies each tuple within its own table | References a Primary (or Unique) Key in another table to link rows |\n| **Integrity Enforced** | **Entity Integrity** | **Referential Integrity** |\n| **NULL Values** | **Not allowed** (`NOT NULL`) | Allowed (unless `NOT NULL` is explicitly set) |\n| **Duplicate Values** | **Not allowed** (`UNIQUE`) | Allowed (supports `1:N` relationships) |\n| **Count per Table** | Exactly **1** per table | A table may define **multiple** foreign keys |",
      "studyGuide": {
        "concept": "A primary key is a table's official unique ID badge (never blank, never duplicated). A foreign key is a cross-reference pointer stored in a child table that must match an existing parent ID badge (or stay NULL), preventing broken links and orphan records.",
        "memoryTrick": "PK = Entity Integrity (1 per table, unique, no NULL); FK = Referential Integrity (many per table, duplicates/NULL allowed).",
        "relatedQuestions": [
          "Q: What are `ON DELETE CASCADE` and `ON DELETE RESTRICT`? — `CASCADE` automatically deletes matching child rows when a parent row is deleted; `RESTRICT` blocks parent deletion if child rows exist.",
          "Q: Can a foreign key reference a column in the same table? — Yes; a self-referencing foreign key models hierarchies like `Employee(emp_id, manager_id REFERENCES Employee(emp_id))`.",
          "Q: Can a foreign key reference a UNIQUE (non-primary) column? — Yes, SQL allows a foreign key to reference either a `PRIMARY KEY` or a `UNIQUE` constraint."
        ]
      }
    },
    {
      "id": "dbms-3m-28",
      "number": 28,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is cardinality in the ER model? Name its types.",
      "answer": "**Cardinality (Mapping Cardinality)** defines the maximum number of entity instances of one entity set that can be associated with an instance of another entity set through a relationship.\n\n**Four Cardinality Ratios:**\n1. **One-to-One (`1:1`):** One `Person` holds one `Passport`.\n2. **One-to-Many (`1:N`):** One `Department` employs many `Employees`.\n3. **Many-to-One (`N:1`):** Many `Students` belong to one `College`.\n4. **Many-to-Many (`M:N`):** Many `Students` enroll in many `Courses`.",
      "studyGuide": {
        "concept": "Cardinality tells you the 'how many to how many' rule of a relationship, which directly dictates how tables and foreign keys are built in SQL. For 1:N, the foreign key goes into the 'Many' table; for M:N, you always create a separate junction table.",
        "memoryTrick": "1:1 / 1:N → FK on the N side; M:N → always build a 3rd bridge/junction table.",
        "relatedQuestions": [
          "Q: Differentiate between cardinality and participation constraint. — Cardinality specifies the maximum associations (`1` or `N`); participation specifies the minimum (`0` = partial/single line, `1+` = total/double line).",
          "Q: Where is the foreign key placed when mapping a 1:N relationship to tables? — On the `N` (many) side table, referencing the primary key of the `1` side.",
          "Q: How is a 1:1 relationship converted into relational tables? — Place the primary key of one entity as a `UNIQUE` foreign key in the other (preferring the total-participation side)."
        ]
      }
    },
    {
      "id": "dbms-3m-29",
      "number": 29,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a partial dependency? Give an example.",
      "answer": "A **Partial Dependency** occurs when a **non-prime attribute** is functionally dependent on only a **proper subset** of a composite candidate key rather than the entire candidate key.\n\n- **Example:** In `Enrollment(student_id, course_id, student_name, grade)`:\n  - Composite Candidate Key: `(student_id, course_id)`\n  - `student_id → student_name` is a **partial dependency** (depends only on `student_id`).\n- **Impact & Fix:** Violates **2NF**; resolved by decomposing into `Student(student_id, student_name)` and `Enrollment(student_id, course_id, grade)`.",
      "studyGuide": {
        "concept": "If a table needs two columns together to identify a row (like `student_id` + `course_id`), every descriptive column should belong to that specific pairing (like `grade`). Storing `student_name` there repeats the student's name for every course they take because it only depends on part of the key.",
        "memoryTrick": "Partial = Part of a composite key determines a non-prime column → Breaks 2NF.",
        "relatedQuestions": [
          "Q: Can a partial dependency exist if the candidate key has only one attribute? — No; partial dependency requires a composite candidate key with at least two attributes.",
          "Q: Is `A → B` a partial dependency if `B` is a prime attribute (part of another candidate key)? — No; by definition, partial dependency violations for 2NF apply only when the RHS is a non-prime attribute.",
          "Q: What anomalies does a partial dependency cause? — Redundant duplication of entity details and update/insertion/deletion anomalies."
        ]
      }
    },
    {
      "id": "dbms-3m-30",
      "number": 30,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a transitive dependency? Give an example.",
      "answer": "A **Transitive Dependency** occurs when a non-prime attribute depends indirectly on a candidate key through another non-prime attribute: `X → Y` and `Y → Z` (where `X` is a candidate key, `Y` is not a super key, `Y ↛ X`, and `Z` is non-prime), implying `X → Z`.\n\n- **Example:** In `Employee(emp_id, dept_id, dept_name)`:\n  `emp_id → dept_id` and `dept_id → dept_name` (hence `emp_id → dept_name` is transitive).\n- **Impact & Fix:** Violates **3NF**; decomposed into `Employee(emp_id, dept_id)` and `Department(dept_id, dept_name)`.",
      "studyGuide": {
        "concept": "A transitive dependency is a domino chain (`Key → Non-key → Another Non-key`). Here `dept_name` really belongs to `dept_id`, not directly to `emp_id`, so repeating `dept_name` on every employee row wastes space and risks inconsistent department names on updates.",
        "memoryTrick": "Transitive = Key → Non-key → Non-key domino chain → Breaks 3NF.",
        "relatedQuestions": [
          "Q: Why is `Y ↛ X` stated in the transitive dependency definition? — If `Y → X` held too, `Y` would itself be a candidate key (super key), so `Y → Z` would not violate 3NF.",
          "Q: Does `X → Y → Z` violate 3NF if `Z` is a prime attribute? — No; 3NF permits `Y → Z` when `Z` is prime, though BCNF still forbids it if `Y` is not a super key.",
          "Q: How do you remove a transitive dependency? — Split out the determinant and dependent `(Y, Z)` into their own table with `Y` as primary key, leaving `Y` as a foreign key in the original table."
        ]
      }
    },
    {
      "id": "dbms-3m-31",
      "number": 31,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "State the condition for BCNF. How does it differ from 3NF?",
      "answer": "**BCNF (Boyce-Codd Normal Form) Condition:**\nA relation `R` is in BCNF if, for **every non-trivial functional dependency `X → Y`**, **`X` is a Super Key** of `R`.\n\n**Difference from 3NF:**\n- **3NF** allows a non-trivial FD `X → Y` even when `X` is *not* a super key, provided `Y` is a **prime attribute** (part of a candidate key).\n- **BCNF** removes that exception—every determinant `X` must be a super key, making BCNF strictly stronger than 3NF.\n- **Trade-off:** 3NF always guarantees lossless-join and dependency-preserving decomposition, whereas BCNF guarantees lossless-join but may sacrifice dependency preservation.",
      "studyGuide": {
        "concept": "3NF leaves one tiny loophole for tables with overlapping composite candidate keys: a non-super-key column can still determine part of a key. BCNF closes that loophole completely—nothing on the left of an arrow is allowed unless it is a super key.",
        "memoryTrick": "3NF: LHS = Super Key OR RHS = Prime. BCNF: LHS = Super Key ONLY (zero exceptions!).",
        "relatedQuestions": [
          "Q: When can a relation be in 3NF yet fail BCNF? — Only when it has multiple overlapping composite candidate keys and a non-super-key determines a prime attribute.",
          "Q: Is every BCNF relation automatically in 3NF? — Yes; BCNF is a strict subset of 3NF (`BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF`).",
          "Q: Why do practical designs sometimes stop at 3NF instead of BCNF? — To preserve all functional dependencies locally without expensive cross-table joins on writes."
        ]
      }
    },
    {
      "id": "dbms-3m-32",
      "number": 32,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a lossless-join decomposition?",
      "answer": "A **Lossless-Join (Non-Additive Join) Decomposition** splits a relation `R` into `R1, R2, ...` such that taking their natural join reproduces the **exact original relation `R`** (`R1 ⋈ R2 = R`) without generating any fake (spurious) tuples.\n\n- **Binary Decomposition Test:** Splitting `R` into `R1` and `R2` is lossless if and only if the common attribute set `(R1 ∩ R2)` is a **super key** of at least one decomposed table:\n  `(R1 ∩ R2) → R1` **OR** `(R1 ∩ R2) → R2`.\n- **Example:** Splitting `Emp(emp_id, name, dept)` into `R1(emp_id, name)` and `R2(emp_id, dept)` is lossless because `emp_id` is a key of both.",
      "studyGuide": {
        "concept": "Ironically, a 'lossy' join does not lose rows—it loses *information accuracy* by inventing bogus extra combinations when you join tables back together on a non-unique column. Ensuring the shared join column uniquely identifies rows in at least one half guarantees exact reconstruction.",
        "memoryTrick": "Lossless = Common column `(R1 ∩ R2)` must be a Super Key in R1 OR R2 (no fake rows on join).",
        "relatedQuestions": [
          "Q: Why is a lossy decomposition unacceptable in database design? — Joining the decomposed tables produces spurious tuples that never existed in the original data, corrupting query answers.",
          "Q: How do you test lossless join for decomposition into 3 or more tables? — Use the Chase (tableau) algorithm or repeatedly combine two relations whose intersection determines one of them.",
          "Q: Does a lossless-join decomposition automatically preserve all dependencies? — No; lossless join and dependency preservation are independent properties (e.g., BCNF is always lossless but not always dependency-preserving)."
        ]
      }
    },
    {
      "id": "dbms-3m-33",
      "number": 33,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is dependency preservation in decomposition?",
      "answer": "**Dependency Preservation** ensures that when a relation `R` with functional dependency set `F` is decomposed into `R1, R2, ..., Rn`, every dependency in `F` can be enforced locally within individual decomposed tables without joining them.\n\n- **Formal Condition:** `(F1 ∪ F2 ∪ ... ∪ Fn)⁺ = F⁺`, where `Fi` is the set of FDs from `F⁺` whose attributes all lie within `Ri`.\n- **Benefit:** Prevents costly cross-table joins when validating constraints during `INSERT` and `UPDATE`.\n- **Example:** `R(A, B, C)` with `A → B, B → C` split into `R1(A, B)` and `R2(B, C)` preserves both FDs locally.",
      "studyGuide": {
        "concept": "When you split one table into several smaller ones, you still want the database to enforce all original business rules cheaply. Dependency preservation means every rule lives completely inside a single new table so the DBMS can validate writes instantly without joining tables back together.",
        "memoryTrick": "Dependency Preserved = Union of local FDs closes to original F⁺ (check every rule without a JOIN).",
        "relatedQuestions": [
          "Q: Which normal form always guarantees both lossless-join and dependency-preserving decomposition? — 3NF (via the 3NF synthesis algorithm using a canonical cover).",
          "Q: Give a quick example of a decomposition that loses a dependency. — Splitting `R(A, B, C)` (`A → B, B → C`) into `R1(A, B)` and `R2(A, C)` is lossless on `A` but fails to preserve `B → C` locally.",
          "Q: What happens if a dependency is not preserved after BCNF decomposition? — Enforcing that rule requires an application-level check, trigger, or cross-table join assertion."
        ]
      }
    },
    {
      "id": "dbms-3m-34",
      "number": 34,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "List the steps of query processing.",
      "answer": "The four stages of **Query Processing** in a DBMS:\n\n1. **Parsing & Validation:** Lexical/syntax analyzer checks SQL grammar and verifies tables, columns, and permissions against the system catalog.\n2. **Translation:** Converts the validated parse tree into an internal **Relational Algebra** expression.\n3. **Query Optimization:** Cost-based optimizer evaluates equivalent algebraic plans and access paths (indexes, join algorithms) to pick the lowest-cost physical plan.\n4. **Execution (Evaluation Engine):** Executes the chosen plan on disk/buffer pages and returns the resulting tuples.",
      "studyGuide": {
        "concept": "SQL is declarative—you state *what* data you want, not *how* to fetch it. Query processing is the DBMS's internal compiler and planner that verifies your SQL, rewrites it into relational algebra, picks the cheapest index/join strategy, and runs it to return rows.",
        "memoryTrick": "P-T-O-E pipeline: Parse → Translate (Rel. Algebra) → Optimize (lowest cost) → Execute.",
        "relatedQuestions": [
          "Q: What information does the query optimizer read from the system catalog? — Table row counts, page counts, column distinct-value histograms, and available indexes.",
          "Q: What is the difference between a logical query plan and a physical query plan? — A logical plan uses relational algebra operators (`σ`, `π`, `⋈`); a physical plan picks concrete algorithms (`Index Scan`, `Hash Join`).",
          "Q: How can you inspect the optimizer's chosen plan in PostgreSQL? — Prepend `EXPLAIN` or `EXPLAIN ANALYZE` to the SQL query."
        ]
      }
    },
    {
      "id": "dbms-3m-35",
      "number": 35,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is query optimization? Why is it needed?",
      "answer": "**Query Optimization** is the process by which a DBMS enumerates equivalent execution plans for a SQL query and selects the **lowest-cost plan** (minimizing disk I/O, CPU, and memory usage).\n\n**Why It Is Needed:**\n1. **Massive Performance Gap:** Two equivalent plans for the same SQL query can differ by orders of magnitude (milliseconds with an index scan vs. minutes with a full table scan).\n2. **Optimal Join Ordering & Algorithms:** Automatically selects the best join order, join method (Nested Loop, Hash, Merge), and heuristic rewrites (such as pushing `WHERE` selections down before joins).\n3. **Declarative Abstraction:** Developers write clean SQL without manually coding physical access paths.",
      "studyGuide": {
        "concept": "Just like GPS maps compare multiple routes to avoid traffic, the query optimizer compares different ways to read indexes and join tables using live table statistics. Filtering rows early ('pushing selection down') and picking the right join order routinely turn minute-long queries into millisecond responses.",
        "memoryTrick": "Optimizer = SQL GPS: chooses best index, join order, and join algorithm using table stats.",
        "relatedQuestions": [
          "Q: Differentiate between heuristic (rule-based) and cost-based query optimization. — Heuristic applies fixed rules like pushing `σ` (selection) down; cost-based estimates I/O + CPU cost using catalog statistics.",
          "Q: Why does pushing `SELECT` (`σ`) before `JOIN` (`⋈`) speed up queries? — It shrinks intermediate table sizes early so far fewer rows enter the expensive join step.",
          "Q: How do you refresh table statistics for the PostgreSQL optimizer? — Run `ANALYZE table_name;` (or rely on `autovacuum`)."
        ]
      }
    },
    {
      "id": "dbms-3m-36",
      "number": 36,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a correlated subquery? Give an example.",
      "answer": "A **Correlated Subquery** is a nested query that **references one or more columns from its outer query**, causing it to be evaluated logically **once per outer row**.\n\n**Example:** Retrieve employees earning above their own department's average salary:\n```sql\nSELECT e.name, e.dept_id, e.salary\nFROM Employees e\nWHERE e.salary > (\n  SELECT AVG(e2.salary)\n  FROM Employees e2\n  WHERE e2.dept_id = e.dept_id\n);\n```\n- Here, `e2.dept_id = e.dept_id` binds the inner query to each outer row `e`.",
      "studyGuide": {
        "concept": "An ordinary (non-correlated) subquery can run by itself first and hand one fixed answer to the outer query. A correlated subquery behaves like a nested `for` loop: it cannot execute standalone because it plugs in a column value from the current outer row on every iteration.",
        "memoryTrick": "Correlated = Inner `WHERE` references outer alias (`e.dept_id`) → acts like a nested loop.",
        "relatedQuestions": [
          "Q: How can a correlated subquery often be rewritten for better performance? — Using a `JOIN` on a grouped CTE/derived table or a window function like `AVG(salary) OVER (PARTITION BY dept_id)`.",
          "Q: Can a correlated subquery run independently on its own? — No; executing the inner query alone fails with an undefined table/alias error.",
          "Q: Which operator is most commonly paired with correlated subqueries? — `EXISTS` / `NOT EXISTS` (semi-join / anti-join checks)."
        ]
      }
    },
    {
      "id": "dbms-3m-37",
      "number": 37,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between the IN and EXISTS operators.",
      "answer": "| Feature | IN Operator | EXISTS Operator |\n|---|---|---|\n| **Mechanism** | Compares an expression against the value list returned by the subquery | Tests whether a correlated subquery returns **at least one row** (`TRUE`/`FALSE`) |\n| **Evaluation** | Typically materializes inner result set first | Short-circuits immediately upon finding the first matching row |\n| **NULL Safety** | `NOT IN` returns **empty set** if subquery yields any `NULL` | `NOT EXISTS` handles `NULL` values safely |\n| **Best Use Case** | Small, static, or non-correlated value lists | Large correlated subqueries with indexed join keys |",
      "studyGuide": {
        "concept": "IN checks 'is my value inside this returned list?', whereas EXISTS asks 'does at least one matching row exist?' The biggest exam and production trap is `NOT IN`: because SQL uses three-valued logic (`x != NULL` is UNKNOWN), a single NULL in the inner result makes `NOT IN` return zero rows—whereas `NOT EXISTS` never falls into that trap.",
        "memoryTrick": "EXISTS stops at first match & stays NULL-safe; `NOT IN` breaks if subquery contains ANY NULL!",
        "relatedQuestions": [
          "Q: Why does `WHERE id NOT IN (1, 2, NULL)` return zero rows? — It expands to `id != 1 AND id != 2 AND id != NULL`; since `id != NULL` is UNKNOWN, the whole AND condition never evaluates to TRUE.",
          "Q: Does `SELECT 1` vs `SELECT *` inside `EXISTS (...)` matter? — No; `EXISTS` only checks row presence and ignores the projected column list.",
          "Q: Can `IN` compare multiple columns at once in PostgreSQL? — Yes, using row constructors such as `WHERE (dept_id, salary) IN (SELECT dept_id, MAX(salary) ...)`."
        ]
      }
    },
    {
      "id": "dbms-3m-38",
      "number": 38,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a composite index? When is it useful?",
      "answer": "A **Composite (Multi-Column) Index** is a single B-tree index built across **two or more columns** in a defined order:\n```sql\nCREATE INDEX idx_city_age ON Customer(city, age);\n```\n\n**When It Is Useful:**\n1. **Multi-Column Filtering:** Accelerates queries filtering on both columns (`WHERE city = 'Delhi' AND age > 25`).\n2. **Leftmost Prefix Rule:** Serves lookups on the leading column (`city`) or full prefix (`city, age`), though not efficiently on `age` alone.\n3. **Avoids Sorting:** Speeds up `ORDER BY city, age` using pre-sorted index order.",
      "studyGuide": {
        "concept": "A composite index on `(last_name, first_name)` works just like a phonebook sorted first by last name and then by first name. Looking up by last name or by both names is instant, but searching only by first name forces scanning the whole book—that is the leftmost prefix rule.",
        "memoryTrick": "Composite Index = Phonebook `(A, B)`: fast for `(A)` or `(A, B)`, useless for `(B)` alone! Put equality columns before range columns.",
        "relatedQuestions": [
          "Q: In what column order should you create a composite index for `WHERE dept = 'IT' AND salary > 50000`? — `(dept, salary)`: place the equality (`=`) column first and the range (`>`, `<`) column second.",
          "Q: Can a composite index replace a separate single-column index on its leading column? — Yes; an index on `(a, b)` already handles queries filtering on `a` alone.",
          "Q: What is a covering index with `INCLUDE` in PostgreSQL? — `CREATE INDEX ON tbl(a) INCLUDE (b)` stores `b` in leaf pages to enable Index-Only Scans without adding `b` to sort keys."
        ]
      }
    },
    {
      "id": "dbms-3m-39",
      "number": 39,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "What is a deadlock? State one method to handle it.",
      "answer": "A **Deadlock** is a permanent blocking state in which two or more transactions wait indefinitely in a cycle for locks held by one another (e.g., `T1` holds a lock on `A` and waits for `B`, while `T2` holds `B` and waits for `A`).\n\n**Handling Method — Deadlock Detection & Victim Recovery:**\n- The DBMS periodically constructs a directed **Wait-For Graph** (`Ti → Tj` if `Ti` waits for a lock held by `Tj`).\n- If a **cycle** exists, the DBMS selects one transaction as a **victim** (typically the cheapest to undo), aborts and rolls it back, releasing its locks so other transactions proceed.",
      "studyGuide": {
        "concept": "Deadlock is a classic two-way hallway standoff where neither person moves until the other steps aside. Rather than preventing every possible standoff upfront, modern databases like PostgreSQL run a background Wait-For Graph detector and cleanly abort one transaction (returning a deadlock error so the app can retry).",
        "memoryTrick": "Deadlock = Cycle in Wait-For Graph → Detect cycle → Rollback cheapest Victim.",
        "relatedQuestions": [
          "Q: Name two deadlock prevention protocols based on timestamps. — Wait-Die (older waits, younger aborts) and Wound-Wait (older aborts/wounds younger, younger waits).",
          "Q: How can application developers prevent deadlocks without DBMS intervention? — Always lock/update rows and tables in the exact same global ascending key order across all transactions.",
          "Q: What is starvation (livelock) in deadlock recovery? — Repeatedly picking the same transaction as the victim so it never finishes; prevented by factoring rollback count or age into victim selection."
        ]
      }
    },
    {
      "id": "dbms-3m-40",
      "number": 40,
      "marks": 3,
      "topic": "DBMS Theory",
      "question": "Differentiate between a shared lock and an exclusive lock.",
      "answer": "| Feature | Shared Lock (`S-Lock`) | Exclusive Lock (`X-Lock`) |\n|---|---|---|\n| **Purpose** | Reading data (`SELECT` / `read_item`) | Modifying data (`INSERT`, `UPDATE`, `DELETE`) |\n| **Multiple Holders** | **Yes** — many transactions may hold `S-Lock` simultaneously | **No** — only **one** transaction may hold `X-Lock` at a time |\n| **Compatibility** | Compatible with other `S-Lock`s; blocks `X-Lock` | Incompatible with both `S-Lock` and `X-Lock` |\n| **Example** | Two users viewing the same seat map concurrently | One user booking a seat to prevent double-booking |",
      "studyGuide": {
        "concept": "Shared locks allow multiple readers to inspect the same record simultaneously since reading never mutates data. Exclusive locks act like a 'Do Not Disturb' sign for writers—no other transaction can read or write that locked item until the writer finishes.",
        "memoryTrick": "S-Lock = Share reads (many readers OK, 0 writers); X-Lock = eXclusive write (1 writer only, blocks everyone).",
        "relatedQuestions": [
          "Q: What is lock conversion (lock upgrading)? — Upgrading an existing `S-Lock` to an `X-Lock` during the growing phase of 2PL (a common source of deadlocks if two transactions upgrade simultaneously).",
          "Q: How does PostgreSQL MVCC reduce reliance on read `S-Lock`s? — Standard `SELECT` reads a consistent snapshot without acquiring row-level shared locks that block writers.",
          "Q: How do you explicitly acquire row-level exclusive or shared locks in PostgreSQL SQL? — `SELECT ... FOR UPDATE` (exclusive) and `SELECT ... FOR SHARE` (shared)."
        ]
      }
    }
  ],
  "sixMarks": [
    {
      "id": "dbms-6m-1",
      "number": 1,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the components of the ER model with notations. Draw an ER diagram for a Hospital Management System.",
      "answer": "### 1. Components & Notations of the ER Model\n\n| Component | Meaning | ER Symbol |\n|---|---|---|\n| **Entity** | Real-world object (`Patient`, `Doctor`) | Single Rectangle `[ Entity ]` |\n| **Weak Entity** | Dependent entity lacking a full PK (`Bill_Item`) | Double Rectangle `[[ Entity ]]` |\n| **Attribute** | Property of an entity (`name`, `ward_type`) | Oval `( attr )` |\n| **Key Attribute** | Uniquely identifies an entity (`patient_id`) | Underlined Oval `( _id_ )` |\n| **Multivalued Attribute** | Holds multiple values (`phone_no`) | Double Oval `(( phone ))` |\n| **Derived Attribute** | Computed from another (`age` from `dob`) | Dashed Oval `( -age- )` |\n| **Relationship** | Association between entities (`CONSULTS`) | Diamond `< rel >` |\n\n### 2. ER Diagram: Hospital Management System\n\n```text\n(_patient_id_)  (name)  ((phone))      (_bill_id_)  (total_amt)\n       \\          |        /                 \\          /\n      [     PATIENT     ]──1──< RECEIVES >──N──[  BILL  ]\n                |                                  | 1\n                | M                            << HAS >>\n          < CONSULTS >──(visit_date)               | N (total)\n                | N                         [[ BILL_ITEM ]]──(item_no*)\n                |\n(_doc_id_)─[  DOCTOR  ]──N──< ASSIGNED_TO >──1──[ WARD ]─(ward_type)\n           /          \\                            |\n        (name)    (specialty)                 (_ward_id_)\n```\n\n- **Key Relationships:** `PATIENT` consults `DOCTOR` (`M:N`, attribute `visit_date`); `DOCTOR` is assigned to `WARD` (`N:1`); `PATIENT` receives `BILL` (`1:N`); `BILL_ITEM` is a **weak entity** with partial key `item_no*` (dashed underline), identified by `(bill_id, item_no)` via `<<HAS>>`.",
      "studyGuide": {
        "concept": "An ER diagram models the real-world domain before a single `CREATE TABLE` statement is written. Strong entities become primary tables, attributes specify columns (with visual cues for keys, multivalued fields, and derived fields), and relationships plus cardinality ratios (`1:1`, `1:N`, `M:N`) determine where foreign keys and junction tables go.",
        "memoryTrick": "ER Shapes: Rectangle = Entity, Oval = Attribute, Diamond = Relationship; Double = Weak/Multivalued; Dashed = Derived/Partial Key.",
        "relatedQuestions": [
          "Q: Convert the Hospital Management ER diagram into relational tables. — Create `Patient`, `Doctor`, `Ward(ward_id PK)`, `Bill`, weak table `Bill_Item(bill_id, item_no PK)`, and junction table `Consults(patient_id, doc_id, visit_date)`.",
          "Q: How do you represent a composite attribute like `address` in an ER diagram? — An oval (`address`) branching into sub-ovals (`street`, `city`, `pincode`).",
          "Q: What is participation constraint (total vs. partial) in an ER diagram? — Total participation (double line) means every entity must participate in the relationship; partial (single line) means participation is optional."
        ]
      }
    },
    {
      "id": "dbms-6m-2",
      "number": 2,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "For the schema `Employee(emp_id, name, salary, dept_id)` and `Department(dept_id, dept_name)`, write SQL queries to:\n1. List employees with department names.\n2. Find the department-wise average salary.\n3. Show departments having more than 5 employees.\n4. Find the second highest salary.\n5. List departments with no employees.",
      "answer": "### SQL Queries on `Employee` & `Department`\n\n**Schema:** `Employee(emp_id, name, salary, dept_id)` and `Department(dept_id, dept_name)`.\n\n**1. List employees with their department names:**\n```sql\nSELECT e.emp_id, e.name, d.dept_name\nFROM Employee e\nINNER JOIN Department d ON e.dept_id = d.dept_id;\n```\n*(Use `LEFT JOIN` instead if employees with `dept_id IS NULL` must also appear.)*\n\n**2. Find the department-wise average salary:**\n```sql\nSELECT d.dept_id, d.dept_name, ROUND(AVG(e.salary), 2) AS avg_salary\nFROM Department d\nINNER JOIN Employee e ON d.dept_id = e.dept_id\nGROUP BY d.dept_id, d.dept_name;\n```\n\n**3. Show departments having more than 5 employees:**\n```sql\nSELECT d.dept_id, d.dept_name, COUNT(e.emp_id) AS emp_count\nFROM Department d\nINNER JOIN Employee e ON d.dept_id = e.dept_id\nGROUP BY d.dept_id, d.dept_name\nHAVING COUNT(e.emp_id) > 5;\n```\n*(`HAVING` filters groups after `COUNT()` aggregation.)*\n\n**4. Find the second highest salary:**\n```sql\nSELECT MAX(salary) AS second_highest_salary\nFROM Employee\nWHERE salary < (SELECT MAX(salary) FROM Employee);\n```\n*(Handles tied highest salaries accurately; returns `NULL` if fewer than two distinct salaries exist.)*\n\n**5. List departments with no employees:**\n```sql\nSELECT d.dept_id, d.dept_name\nFROM Department d\nLEFT JOIN Employee e ON d.dept_id = e.dept_id\nWHERE e.emp_id IS NULL;\n```",
      "studyGuide": {
        "concept": "This 5-query pattern tests the core SQL toolkit: joining tables on foreign keys, summarizing with `GROUP BY`, filtering aggregates with `HAVING`, nesting a scalar subquery to exclude the maximum value (so ties don't break '2nd highest'), and using the `LEFT JOIN ... WHERE right_pk IS NULL` anti-join idiom to find empty parent records.",
        "memoryTrick": "2nd highest = `MAX(sal) WHERE sal < (MAX)`; Empty parent = `LEFT JOIN ... WHERE child.id IS NULL`.",
        "relatedQuestions": [
          "Q: How do you find the Nth highest salary (e.g., 3rd highest) cleanly in PostgreSQL? — Use `DENSE_RANK() OVER (ORDER BY salary DESC)` inside a CTE and filter `WHERE rnk = N`.",
          "Q: Why does `ORDER BY salary DESC LIMIT 1 OFFSET 1` fail on duplicate top salaries? — Without `SELECT DISTINCT salary`, two employees sharing the top salary make `OFFSET 1` return the highest salary again.",
          "Q: How can Query 5 (departments with no employees) be written using `NOT EXISTS`? — `SELECT d.dept_id, d.dept_name FROM Department d WHERE NOT EXISTS (SELECT 1 FROM Employee e WHERE e.dept_id = d.dept_id);`"
        ]
      }
    },
    {
      "id": "dbms-6m-3",
      "number": 3,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the different types of SQL joins (INNER, LEFT, RIGHT, FULL, CROSS, SELF) and subqueries (correlated and non-correlated) with examples.",
      "answer": "### 1. Types of SQL Joins\n\nSchema: `Student(id, name, dept_id)`, `Department(dept_id, dept_name)`, `Employee(emp_id, name, manager_id)`.\n\n| Join Type | Result Returned |\n|---|---|\n| **`INNER JOIN`** | Only matching rows present in **both** tables |\n| **`LEFT JOIN`** | All rows from **left** table + matches from right (`NULL` if unmatched) |\n| **`RIGHT JOIN`** | All rows from **right** table + matches from left (`NULL` if unmatched) |\n| **`FULL OUTER JOIN`** | All rows from **both** tables (`NULL` on either unmatched side) |\n| **`CROSS JOIN`** | Cartesian product (every row of A paired with every row of B) |\n| **`SELF JOIN`** | Table joined with **itself** via aliases (e.g., employee–manager) |\n\n```sql\n-- INNER / LEFT / RIGHT / FULL OUTER JOIN\nSELECT s.name, d.dept_name FROM Student s\nINNER JOIN Department d ON s.dept_id = d.dept_id;\n-- Replace INNER with LEFT, RIGHT, or FULL OUTER as required.\n\n-- CROSS JOIN (no ON clause)\nSELECT s.name, d.dept_name FROM Student s CROSS JOIN Department d;\n\n-- SELF JOIN (employees and their managers)\nSELECT e.name AS employee, m.name AS manager\nFROM Employee e LEFT JOIN Employee m ON e.manager_id = m.emp_id;\n```\n\n### 2. Types of Subqueries\n\n1. **Non-Correlated Subquery:** Executes **once** independently; outer query uses its fixed result.\n```sql\nSELECT name, salary FROM Employee\nWHERE salary > (SELECT AVG(salary) FROM Employee);\n```\n\n2. **Correlated Subquery:** References an outer-query column and evaluates **once per outer row**.\n```sql\nSELECT e.name, e.salary FROM Employee e\nWHERE e.salary > (\n  SELECT AVG(e2.salary) FROM Employee e2 WHERE e2.dept_id = e.dept_id\n);\n```",
      "studyGuide": {
        "concept": "Joins combine horizontally related tables along matching keys, differing only in whether unmatched rows survive with NULL padding (outer joins) or get dropped (inner join). Subqueries nest one `SELECT` inside another—non-correlated subqueries compute a single standalone value/list first, while correlated subqueries re-run using each outer row's values.",
        "memoryTrick": "INNER = overlap, LEFT/RIGHT/FULL = preserve unmatched with NULL, CROSS = A × B, SELF = same table with 2 aliases.",
        "relatedQuestions": [
          "Q: What is a NATURAL JOIN and why is it risky in production? — It automatically joins on all identically named columns without an `ON` clause; adding a new same-named column (like `updated_at`) later silently breaks queries.",
          "Q: If Table A has 5 rows and Table B has 4 rows, how many rows does `A CROSS JOIN B` return? — `5 × 4 = 20` rows.",
          "Q: When is a correlated subquery better replaced by a window function? — When comparing every row against its group's aggregate (`AVG() OVER (PARTITION BY dept_id)` scans the table once instead of repeatedly)."
        ]
      }
    },
    {
      "id": "dbms-6m-4",
      "number": 4,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain 1NF, 2NF, 3NF and BCNF with a suitable example, showing the decomposition at each step.",
      "answer": "### Normalization Step-by-Step (`1NF → 2NF → 3NF → BCNF`)\n\n**Unnormalized:** `ProjectReport(emp_id, emp_name, dept_id, dept_name, project_id, hours, phones)`\n**FDs:** `emp_id → emp_name, dept_id, dept_name`; `dept_id → dept_name`; `(emp_id, project_id) → hours`.\n\n#### 1. 1NF (Atomic Values)\n- Every column holds atomic values; split multi-valued `phones`:\n  - `EmpProject(emp_id, project_id, emp_name, dept_id, dept_name, hours)` *(PK: `emp_id, project_id`)*\n  - `EmpPhone(emp_id, phone)` *(PK: `emp_id, phone`)*\n\n#### 2. 2NF (No Partial Dependencies)\n- In 1NF, and no non-prime attribute depends on part of a composite candidate key.\n- *Violation:* `emp_name, dept_id, dept_name` depend only on `emp_id`.\n- *Decompose:*\n  - `Employee(emp_id PK, emp_name, dept_id, dept_name)`\n  - `Assignment(emp_id, project_id, hours)` *(PK: `emp_id, project_id`)*\n  - `EmpPhone(emp_id, phone)` *(already in BCNF)*\n\n#### 3. 3NF (No Transitive Dependencies)\n- In 2NF, and no non-prime attribute depends transitively on a key.\n- *Violation:* In `Employee`, `emp_id → dept_id → dept_name`.\n- *Decompose:*\n  - `Employee(emp_id PK, emp_name, dept_id FK)`\n  - `Department(dept_id PK, dept_name)`\n\n#### 4. BCNF (Every Determinant Is a Super Key)\n- For every non-trivial `X → Y`, `X` must be a super key.\n- *3NF-not-BCNF Example:* `CourseAdvisor(student, subject, professor)` with `(student, subject) → professor` and `professor → subject`. Candidate keys: `(student, subject)` and `(student, professor)`. Valid in 3NF (`subject` is prime), but fails BCNF (`professor` is not a super key).\n- *Decompose:* `ProfSubject(professor PK, subject)` and `StudentProf(student, professor)` *(PK: `student, professor`)*. Lossless on `professor`.",
      "studyGuide": {
        "concept": "Each normal form removes one specific source of duplicate data. 1NF flattens multi-valued cells, 2NF pulls out columns tied to only half of a composite key, 3NF breaks non-key-to-non-key chains, and BCNF handles overlapping composite candidate keys where a non-key still determines a prime attribute.",
        "memoryTrick": "1NF = Atomic; 2NF = Whole Key; 3NF = Nothing But the Key; BCNF = Every LHS is a Super Key.",
        "relatedQuestions": [
          "Q: In the `CourseAdvisor` BCNF decomposition above, which functional dependency is lost? — `(student, subject) → professor` cannot be checked without joining `ProfSubject` and `StudentProf`.",
          "Q: Why must `EmpPhone(emp_id, phone)` be preserved when converting to 1NF? — Dropping `phones` would lose data; moving repeating values to a child table ensures lossless 1NF.",
          "Q: What is Fourth Normal Form (4NF)? — BCNF plus elimination of non-trivial multi-valued dependencies (`X ↠ Y`)."
        ]
      }
    },
    {
      "id": "dbms-6m-5",
      "number": 5,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain functional dependencies and attribute closure. Find the candidate key of R(A, B, C, D) with FDs A → B, B → C, C → D. Also explain insertion, deletion and update anomalies.",
      "answer": "### 1. Functional Dependencies & Attribute Closure\n\n- **Functional Dependency (`X → Y`):** A semantic constraint stating that if two tuples agree on attribute set `X` (determinant), they must also agree on `Y` (dependent): `t1[X] = t2[X] ⇒ t1[Y] = t2[Y]`.\n- **Attribute Closure (`X⁺`):** The complete set of attributes functionally determined by `X` under a given FD set `F`. Computed iteratively: initialize `result = X`, then repeatedly add `B` whenever `A → B ∈ F` and `A ⊆ result` until no new attribute can be added. `X` is a **super key** iff `X⁺ = R`.\n\n### 2. Candidate Key of `R(A, B, C, D)` with `A → B, B → C, C → D`\n\n- **Step 1 (Essential Attributes):** Attributes on the RHS of FDs are `{B, C, D}`. Attribute **`A`** never appears on any RHS, so `A` must belong to every candidate key.\n- **Step 2 (Compute `A⁺`):**\n  - Initial: `A⁺ = {A}`\n  - Apply `A → B`: `{A, B}`\n  - Apply `B → C`: `{A, B, C}`\n  - Apply `C → D`: `{A, B, C, D}` = all attributes of `R`.\n- **Step 3 (Minimality):** `A` is a single attribute, so no proper non-empty subset exists.\n- **Result:** **`A`** is the **unique candidate key** of `R`.\n\n### 3. Database Anomalies in Unnormalized Relations\n\nConsider unnormalized `EmpDept(emp_id, emp_name, dept_id, dept_name)`:\n1. **Insertion Anomaly:** A newly created department cannot be inserted until at least one employee is assigned to it (since `emp_id` cannot be `NULL`).\n2. **Deletion Anomaly:** Deleting the last employee in a department unintentionally erases that department's record.\n3. **Update Anomaly:** Because `dept_name` is duplicated across many rows, renaming a department requires updating every matching row; missing one causes inconsistent data.",
      "studyGuide": {
        "concept": "Attribute closure is your superpower for finding candidate keys mechanically: start with columns that never appear on the right-hand side of any arrow (because nothing else can derive them), chase arrows until you stop discovering new columns, and if you reach every column in the table, you have found a candidate key.",
        "memoryTrick": "Essential Key Rule: Never on RHS → MUST be in every Candidate Key! Chase arrows for `X⁺ = R`.",
        "relatedQuestions": [
          "Q: What if `X⁺` of all essential (non-RHS) attributes does not cover `R`? — Add one attribute at a time from the remaining attributes appearing on both LHS and RHS, compute closures, and keep minimal super keys.",
          "Q: Find the candidate keys of `R(A, B, C, D)` with `A → B, B → C, C → A, A → D`. — Since `A, B, C` derive each other and `D`, the three candidate keys are `{A}`, `{B}`, and `{C}`.",
          "Q: How does normalizing `EmpDept` eliminate all three anomalies? — Splitting into `Employee(emp_id, emp_name, dept_id)` and `Department(dept_id, dept_name)` allows departments to exist, update once, and survive employee deletion."
        ]
      }
    },
    {
      "id": "dbms-6m-6",
      "number": 6,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the ACID properties in detail with a bank money-transfer example.",
      "answer": "### ACID Properties with Bank Money-Transfer Example\n\n**Scenario:** Transfer `₹1,000` from Account `A` (initial balance `₹5,000`) to Account `B` (initial balance `₹2,000`; combined total = `₹7,000`).\n\n```sql\nBEGIN;\nUPDATE Accounts SET balance = balance - 1000 WHERE acc_id = 'A'; -- ₹4,000\nUPDATE Accounts SET balance = balance + 1000 WHERE acc_id = 'B'; -- ₹3,000\nCOMMIT;\n```\n\n```text\nBEGIN ──► Debit A (-1000) ──► Credit B (+1000) ──► COMMIT (A=4000, B=3000)\n                 │                    │\n            [Crash/Error] ───────► ROLLBACK (Restores A=5000, B=2000)\n```\n\n1. **Atomicity (All or Nothing):**\n   - Both `Debit A` and `Credit B` execute as one indivisible unit. If the server crashes after debiting `A` but before crediting `B`, the **Recovery Manager** rolls back the debit using the **Write-Ahead Log (WAL)** so `₹1,000` never vanishes.\n2. **Consistency (Preserves Invariants):**\n   - All integrity rules and business invariants hold before and after the transaction: total balance remains `5000 + 2000 = 4000 + 3000 = ₹7,000`, and `CHECK (balance >= 0)` is enforced.\n3. **Isolation (Concurrent Independence):**\n   - If another transaction reads total bank balance mid-transfer, the **Concurrency Control Manager** (locking / MVCC) hides the intermediate state (`A=4000, B=2000`, total `₹6,000`), ensuring results match serial execution.\n4. **Durability (Crash Persistence):**\n   - Once `COMMIT` returns success, commit records are flushed to non-volatile disk via WAL; `A=4000` and `B=3000` survive subsequent crashes or power outages.",
      "studyGuide": {
        "concept": "The bank-transfer scenario illustrates why all four ACID pillars are needed simultaneously: Atomicity stops half-completed transfers, Consistency preserves the total money sum and constraints, Isolation hides mid-transfer balances from concurrent auditors, and Durability keeps the committed balances safe if power fails one second later.",
        "memoryTrick": "ACID Enforcers: A & D → Recovery Manager (WAL UNDO/REDO); C → Constraints & App Logic; I → Concurrency Control (2PL/MVCC).",
        "relatedQuestions": [
          "Q: How does Write-Ahead Logging (WAL) guarantee both Atomicity and Durability? — Every change is logged to disk before modifying data pages; after a crash, uncommitted changes are UNDONE (Atomicity) and committed changes are REDONE (Durability).",
          "Q: Why can't ACID transactions easily span multiple microservices? — Each microservice owns a separate database, so cross-service ACID requires slow blocking Two-Phase Commit (2PC); teams instead use the Saga pattern.",
          "Q: What happens if a `CHECK (balance >= 0)` constraint fails on `Debit A`? — Consistency enforcement aborts the statement/transaction, rolling back any partial work."
        ]
      }
    },
    {
      "id": "dbms-6m-7",
      "number": 7,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the states of a transaction with a state diagram. Describe the concurrency problems: lost update, dirty read, non-repeatable read and phantom read.",
      "answer": "### 1. Transaction State Diagram & Lifecycle\n\n```text\n                 ┌─────────────────────┐\n                 │ Partially Committed ├──► [ Committed ] ──┐\n[ Active ] ─────►│                     │                    ▼\n    │            └──────────┬──────────┘              [ Terminated ]\n    │ (Error/Abort)         │ (Disk/Log Failure)            ▲\n    ▼                       ▼                               │\n[ Failed ] ◄────────────────┘                               │\n    └──────────────────► [ Aborted ] ───────────────────────┘\n```\n\n1. **Active:** Initial state while the transaction reads/writes data.\n2. **Partially Committed:** Final SQL statement executed; changes wait to be flushed to disk.\n3. **Committed:** Changes durably recorded in the WAL/database; cannot be rolled back.\n4. **Failed:** Execution halted due to constraint error, deadlock, or system crash.\n5. **Aborted:** All changes undone (rolled back) to pre-transaction state; transaction is restarted or killed.\n\n### 2. Four Concurrency Control Problems\n\n1. **Lost Update:** `T1` and `T2` both read `bal = 100`; `T1` writes `150` (`+50`) and `T2` writes `80` (`-20`), silently overwriting `T1`'s update (expected `130`).\n2. **Dirty Read:** `T1` updates `bal` to `200` (uncommitted), `T2` reads `200`, then `T1` rolls back to `100`—leaving `T2` acting on phantom uncommitted data.\n3. **Non-Repeatable Read:** `T1` reads `bal = 100`; `T2` updates `bal = 200` and commits; `T1` re-reads the same row and sees a different value (`200`).\n4. **Phantom Read:** `T1` executes `SELECT * FROM Emp WHERE dept = 'IT'` (5 rows); `T2` inserts a new IT row and commits; `T1` re-runs the query and gets 6 rows.",
      "studyGuide": {
        "concept": "Transaction states trace a single transaction from start to durable finish or clean rollback, while concurrency anomalies explain what goes wrong when two transactions overlap without proper isolation. Notice the progression in severity: Dirty Read reads uncommitted data, Non-Repeatable Read sees a committed UPDATE on an existing row, and Phantom Read sees a committed INSERT/DELETE changing the matching row set.",
        "memoryTrick": "Dirty = Uncommitted; Non-Repeatable = Existing row UPDATED; Phantom = New row INSERTED in range; Lost Update = Concurrent overwrites.",
        "relatedQuestions": [
          "Q: Which SQL isolation level prevents each of Dirty Read, Non-Repeatable Read, and Phantom Read? — Read Committed prevents Dirty Read; Repeatable Read prevents Non-Repeatable Read (and Phantoms in PostgreSQL MVCC); Serializable prevents all.",
          "Q: What is a cascading rollback and which concurrency anomaly causes it? — When `T2` performs a Dirty Read from `T1` and `T1` later aborts, forcing `T2` (and any dependent transactions) to abort too.",
          "Q: How does Strict 2PL prevent Dirty Reads? — By holding all Exclusive (`X`) locks until `COMMIT` or `ABORT`, so no other transaction can read uncommitted writes."
        ]
      }
    },
    {
      "id": "dbms-6m-8",
      "number": 8,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain partitioning (horizontal and vertical; range, list and hash) with a PostgreSQL declarative partitioning example.",
      "answer": "### 1. Horizontal vs. Vertical Partitioning\n\n- **Horizontal Partitioning:** Divides a table **by rows** into smaller child partitions sharing the same schema (e.g., splitting orders by year).\n- **Vertical Partitioning:** Divides a table **by columns** into separate tables linked by the primary key (e.g., separating hot `(user_id, name, email)` from large cold `(user_id, bio, avatar_blob)`).\n\n### 2. Three Horizontal Partitioning Strategies\n\n1. **Range Partitioning:** Splits rows by continuous ranges (dates, timestamps, numeric tiers).\n2. **List Partitioning:** Splits rows by explicit discrete category values (countries, regions, status codes).\n3. **Hash Partitioning:** Applies `hash(key) % N` to distribute rows evenly across `N` partitions.\n\n### 3. PostgreSQL Declarative Range Partitioning Example\n\n```sql\n-- 1. Parent partitioned table (PK must include the partition key)\nCREATE TABLE orders (\n  order_id   INT,\n  order_date DATE NOT NULL,\n  amount     NUMERIC(10, 2),\n  PRIMARY KEY (order_id, order_date)\n) PARTITION BY RANGE (order_date);\n\n-- 2. Child partitions (FROM is inclusive, TO is exclusive)\nCREATE TABLE orders_2025 PARTITION OF orders\n  FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');\n\nCREATE TABLE orders_2026 PARTITION OF orders\n  FOR VALUES FROM ('2026-01-01') TO ('2027-01-01');\n\n-- 3. Optional catch-all partition\nCREATE TABLE orders_default PARTITION OF orders DEFAULT;\n```\n\n### 4. Key Benefits\n- **Partition Pruning:** Queries with `WHERE order_date >= '2026-01-01'` scan only `orders_2026`, skipping older partitions.\n- **Instant Archiving:** Dropping or detaching an expired partition (`DETACH PARTITION` / `DROP TABLE`) avoids slow `DELETE` and `VACUUM` overhead.",
      "studyGuide": {
        "concept": "When a single table grows to hundreds of millions of rows, indexes no longer fit in RAM and maintenance slows to a crawl. Declarative partitioning in PostgreSQL lets the application query one logical parent table (`orders`) while PostgreSQL physically stores smaller child tables underneath and automatically prunes irrelevant partitions.",
        "memoryTrick": "Range = `[FROM, TO)` half-open intervals; in PostgreSQL, any `PRIMARY KEY`/`UNIQUE` constraint MUST include the partition key!",
        "relatedQuestions": [
          "Q: Why must the primary key on a PostgreSQL partitioned table include the partition key? — PostgreSQL enforces uniqueness per child partition rather than globally across partitions, so including the partition key guarantees global uniqueness.",
          "Q: Why is `TO ('2026-01-01')` safe from overlapping with `FROM ('2026-01-01')`? — In PostgreSQL range partitioning, lower bounds (`FROM`) are inclusive and upper bounds (`TO`) are exclusive.",
          "Q: How does partitioning differ from sharding? — Partitioning splits a table inside one server; sharding distributes horizontal slices across multiple independent servers."
        ]
      }
    },
    {
      "id": "dbms-6m-9",
      "number": 9,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain advanced PostgreSQL features: JSONB, arrays, CTEs, window functions and extensions, with a SQL example for each.",
      "answer": "### Advanced PostgreSQL Features with SQL Examples\n\n**1. `JSONB` (Binary JSON):**\nStores semi-structured JSON in a decomposed binary format supporting fast containment queries (`@>`) and `GIN` indexing.\n```sql\nCREATE INDEX idx_users_data ON users USING GIN (data);\nSELECT data->>'city' AS city\nFROM users\nWHERE data @> '{\"role\": \"admin\"}';\n```\n\n**2. Native Arrays:**\nAllows storing ordered multi-value lists of any base type directly in a column and querying via `ANY()` or `@>`.\n```sql\nCREATE TABLE posts (id SERIAL PRIMARY KEY, tags TEXT[]);\nSELECT * FROM posts WHERE 'sql' = ANY(tags);\n```\n\n**3. Common Table Expressions (CTEs):**\nNamed temporary result sets defined with `WITH` (or `WITH RECURSIVE` for hierarchies) to simplify complex queries.\n```sql\nWITH HighEarners AS (\n  SELECT emp_id, name, salary FROM Employee WHERE salary > 50000\n)\nSELECT name, salary FROM HighEarners ORDER BY salary DESC;\n```\n\n**4. Window Functions:**\nCompute rankings, running totals, and moving averages across partitions **without collapsing rows** like `GROUP BY`.\n```sql\nSELECT name, dept_id, salary,\n       DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dept_rank\nFROM Employee;\n```\n\n**5. Extensions:**\nModular add-ons installed via `CREATE EXTENSION` (e.g., `uuid-ossp`, `pgcrypto`, `PostGIS`, `pg_trgm`) that add functions, types, and indexes.\n```sql\nCREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";\nSELECT uuid_generate_v4();\n```",
      "studyGuide": {
        "concept": "PostgreSQL stands out because it handles both classic relational data and modern application workloads in one engine: `JSONB` + `GIN` covers document-store needs, Arrays handle tags natively, CTEs replace messy nested subqueries, Window Functions power analytics without losing row granularity, and Extensions add GIS, cryptography, or fuzzy search cleanly.",
        "memoryTrick": "5 PG Superpowers = J-A-C-W-E: JSONB (`->>`, `@>`), Arrays (`ANY`), CTEs (`WITH`), Window (`OVER`), Extensions (`CREATE EXTENSION`).",
        "relatedQuestions": [
          "Q: How do Window Functions differ from `GROUP BY`? — `GROUP BY` collapses all rows in each group into one summary row; Window Functions (`OVER (...)`) keep every original row while attaching the computed aggregate/rank.",
          "Q: Give a use case for `WITH RECURSIVE` CTEs. — Traversing hierarchical trees such as employee-manager org charts or nested category menus.",
          "Q: Which PostgreSQL extension adds geospatial types and distance queries? — `PostGIS`."
        ]
      }
    },
    {
      "id": "dbms-6m-10",
      "number": 10,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain microservices architecture with its components (services, API gateway, service registry, message broker). Compare it with a monolithic architecture.",
      "answer": "### 1. Microservices Architecture & Components\n\n```text\n             [ Client (Web / Mobile) ]\n                         │\n                         ▼\n                 [ API Gateway ]  (Routing, Auth, Rate Limit)\n              ┌──────────┼──────────┐\n              ▼          ▼          ▼\n         [ Auth ]   [ Order ]  [ Payment ] ◄──► [ Service Registry ]\n            │           │           │\n          (DB1)       (DB2)       (DB3)    (Database-per-Service)\n                        │           ▲\n                        ▼           │\n               [ Message Broker (RabbitMQ / Kafka) ]\n```\n\n1. **Services:** Small autonomous services per business domain, each owning a private database (**Database-per-Service**).\n2. **API Gateway:** Single client entry point handling routing, JWT auth, rate limiting, and aggregation.\n3. **Service Registry:** Dynamic directory (e.g., Consul, Eureka) tracking live instance addresses and health.\n4. **Message Broker:** Asynchronous event bus (RabbitMQ/Kafka) decoupling services and supporting Sagas.\n\n### 2. Microservices vs. Monolithic\n\n| Feature | Monolithic | Microservices |\n|---|---|---|\n| **Structure** | Single unified codebase | Small independent services |\n| **Deployment** | Redeploy entire app | Independent per-service CI/CD |\n| **Scaling** | Scale whole app uniformly | Scale only busy services |\n| **Database** | One shared database | Database-per-Service |\n| **Fault Isolation** | One crash can halt all | Failure isolated per service |\n| **Complexity** | Simple dev & debugging | Higher DevOps & network cost |",
      "studyGuide": {
        "concept": "Microservices trade simple in-process function calls and single-DB ACID transactions for organizational and scaling agility. Because services scale up/down dynamically and cannot share tables, supporting infrastructure—an API Gateway at the edge, a Service Registry for lookup, and a Message Broker for async events—keeps the system coordinated.",
        "memoryTrick": "4 Microservices Pillars: Gateway (front door) + Registry (phonebook) + Private DBs (no shared tables) + Broker (async events).",
        "relatedQuestions": [
          "Q: How are distributed transactions handled across Order and Payment services? — Using the Saga pattern (orchestration or choreography) with local transactions and compensating rollbacks.",
          "Q: What is the Circuit Breaker pattern in microservices? — Temporarily halting calls to a failing downstream service to prevent cascading timeouts across the whole system.",
          "Q: Why is the Transactional Outbox pattern used with a message broker? — To atomically save a database change and an outgoing event in the same local DB transaction so events are never lost on crash."
        ]
      }
    },
    {
      "id": "dbms-6m-11",
      "number": 11,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain super key, candidate key, primary key, alternate key, composite key and foreign key using a Student–Course example.",
      "answer": "### Database Keys Explained (Student–Course Schema)\n\n**Schema:** `Student(student_id, roll_no, email, name, dept_id)`, `Course(course_id, title)`, and `Enrollment(student_id, course_id, grade)`.\n\n```text\nSuper Keys ⊃ Candidate Keys = { Primary Key } ∪ { Alternate Keys }\n```\n\n1. **Super Key:** Any attribute or combination of attributes that uniquely identifies every tuple in a relation (may contain extra non-essential columns).\n   - *Example (`Student`):* `{student_id}`, `{student_id, name}`, `{roll_no, email}`.\n2. **Candidate Key:** A **minimal super key**—uniquely identifies rows such that removing any attribute destroys uniqueness.\n   - *Example (`Student`):* `{student_id}`, `{roll_no}`, `{email}`.\n3. **Primary Key:** The **single candidate key** selected by the designer as the table's main identifier; strictly enforces `UNIQUE` and `NOT NULL` (Entity Integrity).\n   - *Example (`Student`):* `student_id`.\n4. **Alternate Key (Secondary Key):** All remaining candidate keys **not** chosen as the Primary Key (typically enforced via `UNIQUE`).\n   - *Example (`Student`):* `roll_no` and `email`.\n5. **Composite Key:** A key composed of **two or more attributes** combined when no single column guarantees uniqueness.\n   - *Example (`Enrollment`):* `(student_id, course_id)` uniquely identifies each enrollment.\n6. **Foreign Key:** An attribute (or set) in a child table referencing the Primary (or Unique) Key of a parent table to enforce **Referential Integrity**.\n   - *Example (`Enrollment`):* `student_id → Student(student_id)` and `course_id → Course(course_id)`.",
      "studyGuide": {
        "concept": "All relational keys fit inside one clean hierarchy. Start with every unique column combination (Super Keys), strip out redundant columns to get Candidate Keys, pick your favorite one as the Primary Key, label the runner-ups Alternate Keys, call any multi-column key a Composite Key, and use Foreign Keys to wire tables together.",
        "memoryTrick": "Key Hierarchy: Super (any unique set) → Candidate (minimal) → 1 Primary + rest Alternate; Composite = 2+ cols; Foreign = cross-table link.",
        "relatedQuestions": [
          "Q: What is a surrogate key vs. a natural key? — A natural key uses real-world business data (e.g., `email`, `isbn`); a surrogate key is a system-generated artificial ID (e.g., `SERIAL` or `UUID`).",
          "Q: Can a Primary Key also be a Composite Key and contain Foreign Keys? — Yes; in `Enrollment(student_id, course_id, grade)`, `(student_id, course_id)` is simultaneously a composite Primary Key and two Foreign Keys.",
          "Q: Why should Primary Keys remain immutable? — Changing a PK forces cascading updates across every referencing Foreign Key table and its indexes."
        ]
      }
    },
    {
      "id": "dbms-6m-12",
      "number": 12,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Draw an ER diagram for a Library Management System including a weak entity and an M:N relationship. Convert it into relational tables.",
      "answer": "### 1. Library Management System ER Diagram\n\n- **`MEMBER` and `BOOK`:** `M:N` relationship **`BORROWS`** (with attributes `borrow_date`, `return_date`).\n- **`BOOK_COPY`:** **Weak Entity** (`[[ ]]`) with partial key `copy_no` (dashed underline), owned by strong entity **`BOOK`** via `1:N` identifying relationship **`<<HAS>>`**.\n\n```text\n(_member_id_) (name) (phone)             (_isbn_)  (title)  (author)\n      \\         |      /                    \\         |        /\n    [      MEMBER      ]──M──< BORROWS >──N──[      BOOK      ]\n                              /       \\               |\n                    (borrow_date) (return_date)       | 1\n                                                 <<  HAS  >>\n                                                      | N (total)\n                                               [[ BOOK_COPY ]]\n                                                 /         \\\n                                        ( copy_no [dashed] ) (status)\n```\n\n### 2. Conversion to Relational Tables (Mapping Rules)\n\n1. **Strong Entities → Separate Tables:**\n   - `Member(member_id PK, name, phone)`\n   - `Book(isbn PK, title, author)`\n2. **Weak Entity (`BOOK_COPY`) → Owner PK + Partial Key as Composite PK:**\n   - `Book_Copy(isbn FK, copy_no, status, PRIMARY KEY (isbn, copy_no))`\n   - `isbn` references `Book(isbn) ON DELETE CASCADE`.\n3. **M:N Relationship (`BORROWS`) → Junction Table with Both PKs + Attributes:**\n   - `Borrow(member_id FK, isbn FK, borrow_date, return_date, PRIMARY KEY (member_id, isbn, borrow_date))`\n   - `member_id` references `Member(member_id)`; `isbn` references `Book(isbn)`.",
      "studyGuide": {
        "concept": "Converting an ER diagram to relational tables follows three mechanical rules: every strong entity becomes its own table, every weak entity copies its owner's primary key to form a composite key `(owner_pk, partial_key)`, and every M:N relationship turns into a bridge table holding both sides' primary keys plus any relationship attributes like `borrow_date`.",
        "memoryTrick": "ER → SQL Rules: Strong = Table; Weak = Owner PK + Partial Key (`ON DELETE CASCADE`); M:N = Junction Table + Rel Attributes.",
        "relatedQuestions": [
          "Q: Why is `borrow_date` included in the Primary Key of `Borrow`? — So the same member can borrow the same book again on a later date without violating primary-key uniqueness.",
          "Q: What if `BORROWS` linked `Member` directly to `Book_Copy` instead of `Book`? — Then `Borrow` would reference the composite key `(isbn, copy_no)` from `Book_Copy` so the library tracks exactly which physical copy was lent.",
          "Q: How is a multivalued attribute (like multiple authors of a Book) converted into tables? — Create a separate table `Book_Author(isbn FK, author_name, PRIMARY KEY (isbn, author_name))`."
        ]
      }
    },
    {
      "id": "dbms-6m-13",
      "number": 13,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "For R(A, B, C, D, E) with FDs A → B, B → C and CD → E, find the candidate key using attribute closure, identify the highest normal form and decompose the relation up to 3NF.",
      "answer": "### Normalization of `R(A, B, C, D, E)` with `F = {A → B, B → C, CD → E}`\n\n#### 1. Finding the Candidate Key (Attribute Closure)\n- RHS attributes of `F` = `{B, C, E}`.\n- Attributes absent from every RHS = **`{A, D}`** → must belong to every candidate key.\n- Compute `(AD)⁺`:\n  - Start: `{A, D}`\n  - Apply `A → B`: `{A, B, D}`\n  - Apply `B → C`: `{A, B, C, D}`\n  - Apply `CD → E`: `{A, B, C, D, E}` = all attributes of `R`.\n- Since `A` and `D` are essential, **`AD`** is the **unique Candidate Key**.\n- **Prime attributes:** `{A, D}` | **Non-prime attributes:** `{B, C, E}`.\n\n#### 2. Highest Normal Form of `R`\n- `R` is in **1NF** (assuming atomic domains).\n- **2NF Check:** Fails 2NF because `A → B` (and `A → C`) is a **partial dependency**—non-prime `B` depends only on `A`, a proper subset of composite key `AD`.\n- **Highest Normal Form:** **1NF**.\n\n#### 3. Lossless & Dependency-Preserving Decomposition to 3NF\nThe given FD set `{A → B, B → C, CD → E}` is already a minimal (canonical) cover. Synthesize one relation per FD plus a candidate-key relation:\n1. **`R1(A, B)`** — FD: `A → B`, PK: `A` *(in 3NF & BCNF)*\n2. **`R2(B, C)`** — FD: `B → C`, PK: `B` *(in 3NF & BCNF)*\n3. **`R3(C, D, E)`** — FD: `CD → E`, PK: `CD` *(in 3NF & BCNF)*\n4. **`R4(A, D)`** — PK: `AD` *(added because none of `R1–R3` contains candidate key `AD`)*\n\n- **Verification:** All FDs are locally preserved in `R1–R3`, and joining `R4 ⋈ R1 ⋈ R2 ⋈ R3` sequentially via `A`, `B`, and `CD` is **lossless**.",
      "studyGuide": {
        "concept": "This is the classic 3NF synthesis algorithm: (1) find candidate keys via essential non-RHS attributes, (2) check 2NF/3NF violations against prime vs. non-prime attributes, (3) create one table for each FD in the minimal cover, and (4) if none of those tables contains a candidate key, add one extra table holding the candidate key (`R4(A, D)`) to guarantee a lossless join.",
        "memoryTrick": "3NF Synthesis = Minimal Cover → 1 Table per FD → Add CK table if missing (never forget `R4(A, D)`!).",
        "relatedQuestions": [
          "Q: What goes wrong if you omit `R4(A, D)` from the decomposition above? — You can no longer join `(A, B, C)` with `(C, D, E)` uniquely on `C` (since `C` is neither a key of `R1⋈R2` nor of `R3`), making the join **lossy**!",
          "Q: Is the final decomposition `{R1, R2, R3, R4}` also in BCNF? — Yes, because the LHS of every FD (`A`, `B`, `CD`) is the primary key of its respective table.",
          "Q: Why is `B → C` also a transitive dependency in `R`? — Because `AD → A → B → C` makes non-prime `C` depend on non-prime `B`, violating 3NF as well."
        ]
      }
    },
    {
      "id": "dbms-6m-14",
      "number": 14,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain lossless-join and dependency-preserving decomposition with suitable examples.",
      "answer": "### 1. Lossless-Join (Non-Additive Join) Decomposition\n\nWhen relation `R` is decomposed into `R1` and `R2`, the decomposition is **lossless** if their natural join reconstructs the **exact original tuples** of `R` (`R1 ⋈ R2 = R`) with zero spurious (fake) tuples.\n\n- **Formal Condition (Binary Split):** `(R1 ∩ R2) → R1` **OR** `(R1 ∩ R2) → R2` (the common attribute set must be a super key in at least one table).\n- **Lossless Example:** `Emp(emp_id, name, dept)` with `emp_id → name, dept` split into `R1(emp_id, name)` and `R2(emp_id, dept)`:\n  - `R1 ∩ R2 = {emp_id}`, which is a key in both `R1` and `R2` → **Lossless**.\n- **Lossy Counter-Example:** Splitting `Emp` with rows `(1, 'Ali', 'IT')` and `(2, 'Ria', 'IT')` into `R1(emp_id, dept)` and `R2(name, dept)` on non-key `dept` yields 4 rows on join—creating 2 spurious rows: `(1, 'Ria', 'IT')` and `(2, 'Ali', 'IT')`.\n\n### 2. Dependency-Preserving Decomposition\n\nA decomposition `{R1, R2, ..., Rn}` is **dependency-preserving** if every functional dependency in `F` can be verified locally within individual tables without performing cross-table joins: `(F1 ∪ F2 ∪ ... ∪ Fn)⁺ = F⁺`.\n\n- **Preserving Example:** `R(A, B, C)` with `F = {A → B, B → C}` decomposed into `R1(A, B)` and `R2(B, C)`:\n  - `A → B` holds inside `R1`; `B → C` holds inside `R2`; common attribute `B` is key of `R2` → **Lossless & Dependency-Preserving**.\n- **Non-Preserving Counter-Example:** Splitting `R` into `R1(A, B)` and `R2(A, C)` is lossless (via key `A`), but `B → C` cannot be enforced without joining `R1` and `R2`.",
      "studyGuide": {
        "concept": "Good database normalization must follow two sanity checks: lossless join guarantees you never invent fake data when re-joining split tables, and dependency preservation guarantees you can still enforce every business rule cheaply on a single table without running joins on every insert.",
        "memoryTrick": "Lossless = Common col is Key in R1 OR R2 (mandatory!); Dependency Preserving = `(∪ Fi)⁺ = F⁺` (avoids join checks).",
        "relatedQuestions": [
          "Q: Which of the two properties is strictly mandatory during normalization? — Lossless-join is strictly mandatory; dependency preservation is desirable (always achieved in 3NF, sometimes traded off in BCNF).",
          "Q: Why does a lossy join produce MORE rows rather than fewer rows? — Because joining on a non-unique column pairs every matching left row with every matching right row, creating spurious combinations.",
          "Q: Compare 3NF and BCNF on lossless join and dependency preservation. — 3NF always guarantees both; BCNF always guarantees lossless join but may sacrifice dependency preservation."
        ]
      }
    },
    {
      "id": "dbms-6m-15",
      "number": 15,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the steps of query processing (parsing, translation, optimization and execution) with a neat diagram.",
      "answer": "### Steps of Query Processing in DBMS\n\n```text\n                     SQL Query\n                         │\n                         ▼\n           [ 1. Parser & Validator ] ◄──► System Catalog\n                         │ (Parse Tree)\n                         ▼\n           [ 2. Relational Translator ]\n                         │ (Relational Algebra Expression)\n                         ▼\n           [ 3. Query Optimizer ] ◄── Table Statistics & Indexes\n                         │ (Lowest-Cost Physical Execution Plan)\n                         ▼\n           [ 4. Evaluation Engine ] ◄──► Buffer Pool / Disk Storage\n                         │\n                         ▼\n                   Query Output\n```\n\n1. **Parsing & Validation:** Checks SQL syntax (lexical/grammar analysis) and consults the **System Catalog** to verify table names, columns, data types, and user privileges.\n2. **Translation:** Converts the verified parse tree into an internal **Relational Algebra** expression (e.g., `SELECT name FROM Emp WHERE salary > 50000` → `π_name(σ_{salary>50000}(Emp))`).\n3. **Query Optimization:** Generates logically equivalent plans (applying heuristics such as pushing selection `σ` down before joins) and uses catalog statistics (row counts, histograms, indexes) to estimate disk I/O + CPU cost, selecting the fastest physical plan (e.g., `Index Scan` vs. `Seq Scan`, `Hash Join` vs. `Nested Loop`).\n4. **Execution (Evaluation Engine):** Executes the chosen physical operator tree over disk pages/buffer cache, applies filters, joins, and sorts, and streams resulting tuples back to the client.",
      "studyGuide": {
        "concept": "Because SQL only tells the database *what* result you want, the query processor acts like a compiler plus route planner. It checks grammar and schema names, turns SQL into mathematical relational algebra, compares cheap vs. expensive ways to read indexes and join tables, and finally runs the winning physical plan.",
        "memoryTrick": "Query Flow = Parse (Catalog) → Translate (Rel. Algebra) → Optimize (Stats → Best Plan) → Execute (Disk/RAM).",
        "relatedQuestions": [
          "Q: What is the difference between a logical plan and a physical execution plan? — Logical plan specifies relational operators (`σ`, `π`, `⋈`); physical plan chooses concrete algorithms (`B-tree Index Scan`, `Merge Join`).",
          "Q: What are the three common physical join algorithms used by DBMS optimizers? — Nested-Loop Join (small/indexed inputs), Hash Join (large unsorted equality joins), and Sort-Merge Join (pre-sorted inputs).",
          "Q: How does PostgreSQL let developers view Steps 3 and 4? — `EXPLAIN` shows the optimizer's plan; `EXPLAIN ANALYZE` runs the Evaluation Engine and prints actual timings."
        ]
      }
    },
    {
      "id": "dbms-6m-16",
      "number": 16,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "For the schema `Student(student_id, name, marks, course_id)` and `Course(course_id, course_name)`, write SQL queries to:\n1. Display each student with the course name.\n2. Find students scoring above the average marks.\n3. Find the topper of each course using a correlated subquery.\n4. Count the students in each course.\n5. List courses with no students.",
      "answer": "### SQL Queries on `Student` & `Course`\n\n**Schema:** `Student(student_id, name, marks, course_id)` and `Course(course_id, course_name)`.\n\n**1. Display each student with the course name:**\n```sql\nSELECT s.student_id, s.name, c.course_name\nFROM Student s\nINNER JOIN Course c ON s.course_id = c.course_id;\n```\n\n**2. Find students scoring above the overall average marks:**\n```sql\nSELECT student_id, name, marks\nFROM Student\nWHERE marks > (SELECT AVG(marks) FROM Student);\n```\n*(Non-correlated scalar subquery computes the overall average once.)*\n\n**3. Find the topper of each course using a correlated subquery:**\n```sql\nSELECT s.student_id, s.name, s.course_id, s.marks\nFROM Student s\nWHERE s.marks = (\n  SELECT MAX(s2.marks)\n  FROM Student s2\n  WHERE s2.course_id = s.course_id\n);\n```\n*(Compares each student's marks against the maximum marks in their own course; handles ties cleanly.)*\n\n**4. Count the students in each course (including empty courses):**\n```sql\nSELECT c.course_id, c.course_name, COUNT(s.student_id) AS student_count\nFROM Course c\nLEFT JOIN Student s ON c.course_id = s.course_id\nGROUP BY c.course_id, c.course_name;\n```\n*(`COUNT(s.student_id)` ignores `NULL`s, returning `0` for empty courses, unlike `COUNT(*)`.)*\n\n**5. List courses with no students:**\n```sql\nSELECT c.course_id, c.course_name\nFROM Course c\nLEFT JOIN Student s ON c.course_id = s.course_id\nWHERE s.student_id IS NULL;\n```",
      "studyGuide": {
        "concept": "Notice two classic SQL subtleties demonstrated here: in Query 4, pairing `LEFT JOIN` with `COUNT(s.student_id)` (never `COUNT(*)`) ensures courses with zero students display `0` instead of `1`; and in Query 3, the correlated `MAX` subquery naturally returns every tied topper for each course.",
        "memoryTrick": "Empty group count trap: ALWAYS use `LEFT JOIN` + `COUNT(child.pk)`, NEVER `COUNT(*)` (which counts the NULL row as 1!).",
        "relatedQuestions": [
          "Q: Rewrite Query 3 (course topper) using a PostgreSQL window function. — Use `RANK() OVER (PARTITION BY course_id ORDER BY marks DESC) AS rnk` inside a CTE and select `WHERE rnk = 1`.",
          "Q: What happens in Query 4 if you accidentally write `COUNT(*)` with `LEFT JOIN`? — Courses with zero students still produce one NULL-padded row, so `COUNT(*)` wrongly returns `1` instead of `0`.",
          "Q: Write Query 5 using `NOT EXISTS`. — `SELECT c.course_id, c.course_name FROM Course c WHERE NOT EXISTS (SELECT 1 FROM Student s WHERE s.course_id = c.course_id);`"
        ]
      }
    },
    {
      "id": "dbms-6m-17",
      "number": 17,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain indexing in DBMS. Compare B-tree and hash indexes, and state when an index should not be used.",
      "answer": "### 1. Indexing in DBMS\n\nAn **Index** is an auxiliary search structure mapping key values to physical row locations (TIDs/row pointers), enabling `O(log n)` or `O(1)` lookups instead of full `O(n)` table scans.\n\n```text\n       [ Root Node ]          (B-Tree: Balanced, Sorted Keys)\n        /         \\\n   [ Internal ] [ Internal ]\n     /     \\       /     \\\n  [Leaf]◄──►[Leaf]◄──►[Leaf] ──► Row Pointers (Heap Pages)\n```\n\n### 2. B-Tree Index vs. Hash Index\n\n| Feature | B-Tree Index | Hash Index |\n|---|---|---|\n| **Supported Queries** | Equality (`=`), **ranges (`<`, `>`, `BETWEEN`)**, prefix `LIKE 'abc%'`, `ORDER BY` | **Exact equality (`=`) only** |\n| **Lookup Complexity** | `O(log n)` | `O(1)` average (degrades on hash collisions) |\n| **Key Ordering** | Maintains keys in sorted order | Unordered (cannot serve range or sort) |\n| **PostgreSQL Default** | **Yes** (`CREATE INDEX`) | No (explicit `USING HASH`) |\n\n### 3. When an Index Should NOT Be Used\n\n1. **Small Tables:** Reading a few data pages sequentially is faster than traversing an index plus heap lookups.\n2. **Write-Heavy Tables:** Frequent `INSERT`, `UPDATE`, and `DELETE` workloads suffer write amplification from updating every index.\n3. **Low-Cardinality Columns:** Columns with few distinct values (e.g., `boolean`, `gender`) match a large share of rows, so the optimizer ignores the index.\n4. **Rarely Filtered Columns:** Unused indexes waste disk space, WAL bandwidth, and shared buffer RAM.",
      "studyGuide": {
        "concept": "A B-tree index keeps keys sorted in a shallow balanced tree with linked leaf pages, making it versatile for exact lookups, ranges, and sorting. A Hash index computes a bucket address directly in O(1) time for `=` checks, but hashing scrambles key order so range queries like `salary > 50000` cannot use it.",
        "memoryTrick": "B-Tree = Sorted Swiss Army Knife (`=`, `<`, `>`, `BETWEEN`, `ORDER BY`); Hash = `=` ONLY!",
        "relatedQuestions": [
          "Q: Why do DBMSs use B+Trees (linked leaves) rather than plain Binary Search Trees on disk? — High fan-out keeps tree height tiny (3–4 disk reads for millions of rows), and linked leaf nodes make range scans fast.",
          "Q: Why does `WHERE name LIKE '%abc'` fail to use a standard B-tree index? — Leading wildcard `%` prevents using sorted prefix order; use a `pg_trgm` GIN index instead.",
          "Q: What is a Covering Index (Index-Only Scan)? — An index containing all columns requested by a query so the DBMS answers directly from index pages without reading the table."
        ]
      }
    },
    {
      "id": "dbms-6m-18",
      "number": 18,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain lock-based concurrency control, Two-Phase Locking (2PL) and Strict 2PL. How are deadlocks detected and prevented?",
      "answer": "### 1. Lock-Based Concurrency Control\n\nTransactions acquire **Shared (`S`) locks** for reading and **Exclusive (`X`) locks** for writing before accessing data items, preventing conflicting operations from interleaving unsafely.\n\n### 2. Two-Phase Locking (2PL) & Strict 2PL\n\n```text\nLocks Held\n  ▲       Lock Point\n  │          /\\                 Strict 2PL: holds all X-locks\n  │  Grow   /  \\  Shrink        flat until COMMIT / ABORT\n  │ (Acq)  /    \\ (Rel)         ───────┐\n  └───────/──────\\────► Time           └──► COMMIT (release X)\n```\n\n- **Basic 2PL:** Divides every transaction into two phases:\n  1. **Growing Phase:** Acquires locks; may not release any lock.\n  2. **Shrinking Phase:** Releases locks; may not acquire any new lock.\n  - *Guarantee:* Ensures **conflict serializability**, but still allows cascading rollbacks and deadlocks.\n- **Strict 2PL:** Follows 2PL and additionally holds **all Exclusive (`X`) locks until `COMMIT` or `ABORT`**, eliminating **dirty reads** and **cascading rollbacks**.\n\n### 3. Deadlock Detection & Prevention\n\n1. **Detection (Wait-For Graph):** Build directed edges `Ti → Tj` when `Ti` waits for a lock held by `Tj`. If a cycle exists (`T1 → T2 → T1`), abort one **victim** transaction and roll it back.\n2. **Prevention Protocols:**\n   - **Wait-Die (Non-preemptive):** Older transaction waits for younger; younger aborts ('dies').\n   - **Wound-Wait (Preemptive):** Older transaction aborts ('wounds') younger; younger waits for older.\n   - **Lock Ordering & Timeouts:** Acquire locks in a fixed global order or abort waits exceeding a timeout.",
      "studyGuide": {
        "concept": "Basic 2PL guarantees serializable schedules by forbidding a transaction from grabbing new locks once it starts releasing them—but releasing a write lock early lets another transaction read uncommitted data. Strict 2PL fixes that by keeping every write lock locked tight until COMMIT/ABORT, and Wait-For Graph detection resolves any circular deadlock that locking creates.",
        "memoryTrick": "2PL = Grow then Shrink (Serializable); Strict 2PL = Hold X-locks till COMMIT (No Dirty Reads); Wait-Die = Older Waits, Wound-Wait = Older Wounds.",
        "relatedQuestions": [
          "Q: Differentiate between Strict 2PL and Rigorous 2PL. — Strict 2PL holds all `X` locks until commit/abort; Rigorous 2PL holds **both `S` and `X` locks** until commit/abort.",
          "Q: Does Two-Phase Locking guarantee deadlock freedom? — No; 2PL guarantees conflict serializability, not deadlock freedom (deadlocks must be prevented or detected).",
          "Q: Why do Wait-Die and Wound-Wait never form circular waits? — Both enforce a strict timestamp ordering so wait edges can only point in one direction (no cycle possible)."
        ]
      }
    },
    {
      "id": "dbms-6m-19",
      "number": 19,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain database clustering. Compare active-active and active-passive clusters, and describe failover.",
      "answer": "### 1. Database Clustering\n\n**Database Clustering** connects multiple database servers (nodes) into a coordinated group operating as a unified system to provide **high availability (HA)**, **fault tolerance**, and **scalability**.\n\n```text\n   Active-Active Cluster               Active-Passive Cluster\n    [ Load Balancer ]                   [ Load Balancer ]\n      /           \\                             │\n     ▼             ▼                            ▼\n[ Node 1 ] ◄═► [ Node 2 ]          [ Primary ] ═══► [ Standby ]\n (R/W)    Sync    (R/W)              (Active)  Repl  (Passive)\n```\n\n### 2. Active-Active vs. Active-Passive Clusters\n\n| Feature | Active-Active Cluster | Active-Passive Cluster |\n|---|---|---|\n| **Node Activity** | **All nodes** process live read/write traffic simultaneously | **One Active** primary handles writes; **Passive** standby stays synced |\n| **Load Balancing** | Built-in across every active node | Primary handles writes (standby may serve read-only queries) |\n| **Failover Time** | Near-instant (peer nodes already active) | Brief switchover delay to promote standby |\n| **Write Conflicts** | Must handle multi-master conflict resolution | None (single authoritative writer) |\n| **Complexity & Cost** | Higher operational & sync complexity | Simpler and widely used (e.g., PostgreSQL + Patroni) |\n\n### 3. Failover Process\n\n**Failover** automatically shifts traffic from a failed primary to a healthy standby:\n1. **Failure Detection:** Cluster manager detects missed heartbeats from the primary.\n2. **Quorum & Fencing:** Consensus (e.g., Raft/etcd) fences off the dead node to prevent split-brain.\n3. **Promotion:** The most up-to-date standby is promoted to the new Primary.\n4. **Rerouting:** Proxy/Load Balancer directs client connections to the new Primary.",
      "studyGuide": {
        "concept": "Database clusters protect against single-server downtime. Active-Passive keeps one clear writer (simple, zero write conflicts) with a warm standby ready to take over; Active-Active lets multiple nodes accept traffic simultaneously for zero-wait failover at the cost of complex multi-master synchronization.",
        "memoryTrick": "Active-Active = all nodes R/W (instant failover, conflict sync); Active-Passive = 1 Primary + Standby (simple, brief promotion).",
        "relatedQuestions": [
          "Q: What is split-brain during failover and how is it prevented? — When a network glitch tricks both nodes into acting as Primary simultaneously; prevented by odd-node quorum voting and STONITH fencing.",
          "Q: Differentiate between RPO and RTO in failover design. — RPO (Recovery Point Objective) is maximum acceptable data loss; RTO (Recovery Time Objective) is maximum acceptable downtime.",
          "Q: Differentiate between failover and switchover. — Failover is unplanned automatic recovery after a crash; switchover is a planned, zero-data-loss manual role swap for maintenance."
        ]
      }
    },
    {
      "id": "dbms-6m-20",
      "number": 20,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain sharding strategies (range, hash and directory-based) with their advantages and challenges.",
      "answer": "### 1. Database Sharding Overview\n\n**Sharding** horizontally partitions a massive dataset across **multiple independent database servers (shards)** so storage and write/read throughput scale out linearly.\n\n```text\n         [ Application / Shard Router ]\n          ┌─────────────┼─────────────┐\n          ▼             ▼             ▼\n     [ Shard 1 ]   [ Shard 2 ]   [ Shard 3 ]\n     (Subset A)    (Subset B)    (Subset C)\n```\n\n### 2. Three Sharding Strategies\n\n1. **Range-Based Sharding:** Assigns rows by contiguous shard-key intervals (e.g., `user_id 1–1M → Shard 1`, `1M–2M → Shard 2`).\n   - *Advantage:* Efficient range queries hit only relevant shards.\n   - *Disadvantage:* Prone to **hotspots** if newest ranges receive most traffic.\n2. **Hash-Based Sharding:** Routes rows via `hash(shard_key) % N` (or **consistent hashing**).\n   - *Advantage:* Uniform data and write distribution; eliminates hotspots.\n   - *Disadvantage:* Range queries must scatter-gather across all shards; naive modulo requires heavy data movement when `N` changes.\n3. **Directory-Based (Lookup) Sharding:** Maintains a central lookup service mapping each shard key (e.g., `tenant_id`) to its physical shard.\n   - *Advantage:* Maximum flexibility to move heavy tenants without changing key logic.\n   - *Disadvantage:* Lookup table adds latency and can become a single point of failure unless cached and replicated.\n\n### 3. Major Challenges of Sharding\n\n- **Cross-Shard Joins:** Joining tables spread across servers incurs heavy network overhead.\n- **Distributed Transactions:** Enforcing ACID across shards requires expensive 2PC or Sagas.\n- **Resharding & Rebalancing:** Adding nodes requires migrating live data safely without downtime.",
      "studyGuide": {
        "concept": "Once a single database server hits its vertical CPU/disk ceiling for writes, sharding splits rows across multiple machines using a routing rule. Range keeps neighbors together (great for ranges, risks hotspots), Hash scrambles evenly (no hotspots, bad for ranges), and Directory stores an explicit address book (most flexible, extra lookup hop).",
        "memoryTrick": "3 Shards = Range (fast ranges, hotspot risk), Hash (even load, hard ranges), Directory (flexible lookup, SPOF risk).",
        "relatedQuestions": [
          "Q: How does Consistent Hashing solve the resharding problem of `hash(key) % N`? — Mapping both keys and servers onto a hash ring means adding a node only moves roughly `1/N` of keys instead of nearly all keys.",
          "Q: What is a celebrity/hot-key problem in sharding? — One massively popular user or tenant concentrates traffic onto a single shard even under hash sharding.",
          "Q: How does vertical scaling differ from sharding? — Vertical scaling upgrades CPU/RAM on one server (has a hardware limit); sharding scales horizontally across many commodity servers."
        ]
      }
    },
    {
      "id": "dbms-6m-21",
      "number": 21,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Consider an `Employees` table containing `employee_id`, `employee_name`, `department_id` and `salary`.\n1. Write an SQL query to retrieve employees whose salary is greater than 30,000.\n2. Write an SQL query to display employees department-wise in descending order of salary.\n3. Explain how query optimization can improve the execution of these queries.",
      "answer": "### SQL Queries & Query Optimization on `Employees`\n\n**Schema:** `Employees(employee_id, employee_name, department_id, salary)`.\n\n**1. Retrieve employees with salary greater than 30,000:**\n```sql\nSELECT employee_id, employee_name, department_id, salary\nFROM Employees\nWHERE salary > 30000;\n```\n\n**2. Display employees department-wise in descending order of salary:**\n```sql\nSELECT department_id, employee_id, employee_name, salary\nFROM Employees\nORDER BY department_id ASC, salary DESC;\n```\n\n**3. How Query Optimization Improves Execution:**\n```sql\nCREATE INDEX idx_emp_salary ON Employees (salary);\nCREATE INDEX idx_emp_dept_sal ON Employees (department_id ASC, salary DESC);\n```\n- **Index Scan vs. Sequential Scan:** For Query 1, if `salary > 30000` is selective (matches a small fraction of rows), the cost-based optimizer uses `idx_emp_salary` (`O(log n)` B-tree range scan) instead of an `O(n)` full table scan.\n- **Eliminating Expensive Sorts:** For Query 2, `idx_emp_dept_sal` already stores entries sorted by `(department_id ASC, salary DESC)`, letting the optimizer stream pre-sorted rows and skip expensive in-memory/external disk sorting.\n- **Statistics & Covering Plans:** Using catalog histograms (`ANALYZE`) and verification via `EXPLAIN ANALYZE`, the optimizer chooses the lowest disk I/O + CPU plan (even an **Index-Only Scan** if all projected columns are included).",
      "studyGuide": {
        "concept": "Writing correct SQL is only half the story—how fast those two queries run depends on avoiding full table scans and expensive sorting. A B-tree index on `salary` speeds up selective range filters, while a composite index matching the exact `ORDER BY department_id ASC, salary DESC` direction hands rows to PostgreSQL already sorted.",
        "memoryTrick": "Optimize `WHERE` with selective B-tree index; optimize `ORDER BY A ASC, B DESC` with matching composite index `(A ASC, B DESC)` to skip Sort.",
        "relatedQuestions": [
          "Q: Why might the optimizer still choose a Sequential Scan for `WHERE salary > 30000` even if `idx_emp_salary` exists? — If 85% of employees earn over 30,000, reading the table sequentially is cheaper than random index-to-heap jumps.",
          "Q: How can you verify whether Query 2 avoided a Sort node in PostgreSQL? — Run `EXPLAIN ANALYZE SELECT ...` and confirm an `Index Scan` without a `Sort` operator.",
          "Q: What does adding `INCLUDE (employee_id, employee_name)` to `idx_emp_dept_sal` achieve? — Turns it into a covering index enabling a faster `Index-Only Scan` without touching heap pages."
        ]
      }
    },
    {
      "id": "dbms-6m-22",
      "number": 22,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the different types of constraints supported by PostgreSQL (PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL and CHECK) with suitable SQL examples. Also explain why constraints are important for maintaining data integrity.",
      "answer": "### 1. PostgreSQL Constraints with SQL Examples\n\n```sql\nCREATE TABLE Departments (\n  dept_id   INT PRIMARY KEY,\n  dept_name VARCHAR(50) UNIQUE NOT NULL\n);\n\nCREATE TABLE Employees (\n  emp_id   INT PRIMARY KEY,                                  -- 1. PRIMARY KEY\n  email    VARCHAR(100) UNIQUE NOT NULL,                     -- 2. UNIQUE & 3. NOT NULL\n  salary   NUMERIC(10, 2) CHECK (salary > 0),                -- 4. CHECK\n  dept_id  INT REFERENCES Departments(dept_id)\n           ON DELETE RESTRICT                                -- 5. FOREIGN KEY\n);\n```\n\n1. **`PRIMARY KEY`:** Uniquely identifies every row (`UNIQUE + NOT NULL`); enforces **Entity Integrity**.\n2. **`FOREIGN KEY`:** Ensures every non-NULL `dept_id` matches an existing `Departments(dept_id)`; enforces **Referential Integrity**.\n3. **`UNIQUE`:** Prevents duplicate non-NULL values across rows (e.g., duplicate `email`).\n4. **`NOT NULL`:** Forbids missing (`NULL`) values in mandatory attributes.\n5. **`CHECK`:** Enforces custom domain/business rules via a boolean expression (`salary > 0`).\n\n### 2. Why Constraints Are Essential for Data Integrity\n\n- **Centralized Database-Level Guardrail:** Rejects invalid inserts/updates even if an application bug, migration script, or manual SQL query bypasses frontend validation.\n- **Prevents Orphan & Duplicate Records:** Foreign keys stop broken relationships while PK/UNIQUE prevent duplicate identities.\n- **Consistent Domain Rules:** Guarantees trustworthy, clean data across all services sharing the database and aids the query optimizer.",
      "studyGuide": {
        "concept": "Never trust application code alone to keep data clean—multiple scripts, services, and developers eventually touch the database. Constraints bake Entity (`PRIMARY KEY`), Referential (`FOREIGN KEY`), and Domain (`NOT NULL`, `UNIQUE`, `CHECK`) integrity rules straight into the storage engine so bad data is physically rejected.",
        "memoryTrick": "3 Integrity Pillars: Entity = PK, Referential = FK, Domain = NOT NULL + UNIQUE + CHECK.",
        "relatedQuestions": [
          "Q: How does PostgreSQL treat multiple `NULL` values in a `UNIQUE` column? — By default, `NULL`s are considered distinct so multiple `NULL`s are allowed (PostgreSQL 15+ adds `UNIQUE NULLS NOT DISTINCT` to forbid multiple NULLs).",
          "Q: What is the difference between a column-level and a table-level `CHECK` constraint? — A column-level `CHECK` references one column (`salary > 0`); a table-level `CHECK` compares multiple columns (`CHECK (end_date >= start_date)`).",
          "Q: What happens on parent deletion under `ON DELETE CASCADE` vs. `ON DELETE SET NULL`? — `CASCADE` deletes child rows automatically; `SET NULL` preserves child rows and clears their foreign key column to `NULL`."
        ]
      }
    },
    {
      "id": "dbms-6m-23",
      "number": 23,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain the SQL isolation levels and state which concurrency problems each level prevents.",
      "answer": "### 1. Read Phenomena (Concurrency Anomalies)\n\n- **Dirty Read:** Reading uncommitted writes from another transaction that may later roll back.\n- **Non-Repeatable Read:** Re-reading the same row yields a different value after another transaction commits an `UPDATE`/`DELETE`.\n- **Phantom Read:** Re-executing a range `WHERE` query returns newly inserted rows committed by another transaction.\n- **Serialization Anomaly:** Concurrent transactions produce a state impossible under any serial order (e.g., write skew).\n\n### 2. SQL Isolation Levels & Prevented Problems\n\n| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Notes (ANSI SQL vs. PostgreSQL) |\n|---|---|---|---|---|\n| **Read Uncommitted** | Possible | Possible | Possible | Lowest isolation; in PostgreSQL behaves as Read Committed |\n| **Read Committed** | **Prevented** | Possible | Possible | **Default in PostgreSQL**; each query sees latest committed data |\n| **Repeatable Read** | **Prevented** | **Prevented** | Possible (SQL) / **Prevented (PG)** | Snapshot taken at transaction start; PG MVCC prevents phantoms |\n| **Serializable** | **Prevented** | **Prevented** | **Prevented** | Strictest; PG uses SSI to prevent write skew (may require retries) |\n\n### 3. SQL Syntax & Trade-Off\n\n```sql\nBEGIN;\nSET TRANSACTION ISOLATION LEVEL REPEATABLE READ;\n-- transactional queries\nCOMMIT;\n```\n- **Trade-Off:** Stricter isolation provides stronger consistency guarantees but reduces concurrency throughput and increases serialization retry aborts.",
      "studyGuide": {
        "concept": "SQL lets you dial isolation up or down like a trade-off slider between speed and strictness. Each higher level eliminates one more read anomaly. Note the important PostgreSQL exam nuance: PostgreSQL's MVCC never allows Dirty Reads (even at Read Uncommitted), and its Repeatable Read already eliminates Phantom Reads—so Serializable exists mainly to stop subtle write-skew anomalies.",
        "memoryTrick": "Ladder (D → N → P → S): Read Uncommitted (none) → Read Committed (no Dirty) → Repeatable Read (no Non-rep, +no Phantom in PG) → Serializable (all prevented).",
        "relatedQuestions": [
          "Q: What is a Write Skew anomaly? — Two concurrent transactions read overlapping data from the same snapshot and update *disjoint* rows, violating a shared invariant (prevented only by `SERIALIZABLE` or explicit `SELECT ... FOR UPDATE`).",
          "Q: What must an application do when using `SERIALIZABLE` isolation in PostgreSQL? — Catch serialization failure errors (`SQLSTATE 40001`) and automatically retry the transaction.",
          "Q: What is the default isolation level in PostgreSQL vs. MySQL InnoDB? — PostgreSQL defaults to `READ COMMITTED`; MySQL InnoDB defaults to `REPEATABLE READ`."
        ]
      }
    },
    {
      "id": "dbms-6m-24",
      "number": 24,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Explain database clustering and its working with a suitable real-world example. Also describe the role of replication, load balancing and failover in database clustering.",
      "answer": "### 1. Database Clustering Architecture & Working\n\n```text\n              [ Application Servers ]\n                         │\n                         ▼\n            [ Load Balancer / Proxy ]\n               ┌─────────┴─────────┐\n               ▼ (Writes)          ▼ (Reads)\n        [ Primary DB ] ══════► [ Standby / Read Replica DB ]\n                   WAL Streaming Replication\n               (Auto-Failover if Primary fails)\n```\n\n**Real-World Example (E-Commerce Flash Sale):**\nDuring a major festive sale on an e-commerce platform, millions of shoppers browse product catalogs (`SELECT`) while thousands place orders (`INSERT`/`UPDATE`). A single database node would saturate CPU/connections or fail completely; a **database cluster** splits read traffic across replicas while guaranteeing 24×7 checkout uptime.\n\n### 2. Roles of Replication, Load Balancing & Failover\n\n1. **Replication:** Continuously streams committed changes (e.g., PostgreSQL WAL records) from the Primary to Standby/Replica nodes.\n   - *Synchronous replication* waits for standby confirmation (zero data loss); *asynchronous replication* minimizes write latency.\n2. **Load Balancing:** A proxy/router (e.g., HAProxy, Pgpool-II) directs all write transactions to the Primary and distributes heavy read queries across multiple Read Replicas.\n3. **Failover:** Health monitors check Primary heartbeats; on hardware/network failure, the cluster fences the failed node, promotes an up-to-date Standby to Primary, and reconnects clients automatically.",
      "studyGuide": {
        "concept": "Clustering solves two different scaling problems with three cooperating mechanisms: Replication keeps identical copies of data on multiple nodes, Load Balancing uses those copies to absorb massive read traffic, and Failover uses a copy to replace the Primary automatically if it crashes.",
        "memoryTrick": "Cluster Trio = Replication (copy WAL data) + Load Balancing (split reads/writes) + Failover (promote standby on crash).",
        "relatedQuestions": [
          "Q: What is replication lag in asynchronous replication? — The brief delay between a write committing on the Primary and appearing on a Read Replica (can cause stale reads right after a write).",
          "Q: Why should Read Replicas NOT be treated as backups? — An accidental `DROP TABLE` or bad `DELETE` immediately replicates to all replicas; true backups require point-in-time recovery (PITR) snapshots.",
          "Q: Compare Synchronous vs. Asynchronous replication trade-offs. — Synchronous guarantees RPO = 0 (zero data loss) at higher write latency; asynchronous offers faster writes with slight data-loss risk on sudden Primary crash."
        ]
      }
    },
    {
      "id": "dbms-6m-25",
      "number": 25,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "Consider an `Employees` table containing `employee_id`, `employee_name`, `department_id` and `salary`.\n1. Write an SQL query to calculate the average salary of each department.\n2. Write an SQL query to retrieve employees whose salary is greater than the average salary of their respective departments.\n3. Explain how a correlated subquery works in the above query.",
      "answer": "### SQL Queries & Correlated Subquery on `Employees`\n\n**Schema:** `Employees(employee_id, employee_name, department_id, salary)`.\n\n**1. Calculate the average salary of each department:**\n```sql\nSELECT department_id, ROUND(AVG(salary), 2) AS avg_salary\nFROM Employees\nGROUP BY department_id;\n```\n\n**2. Retrieve employees earning more than their own department's average:**\n```sql\nSELECT e.employee_id, e.employee_name, e.department_id, e.salary\nFROM Employees e\nWHERE e.salary > (\n  SELECT AVG(e2.salary)\n  FROM Employees e2\n  WHERE e2.department_id = e.department_id\n);\n```\n\n**3. How the Correlated Subquery Works (Step-by-Step Trace):**\nSuppose `Employees` holds: `(1, 'Alice', 10, 60000)`, `(2, 'Bob', 10, 40000)`, `(3, 'Cara', 20, 70000)`, `(4, 'Dan', 20, 90000)`.\n\n| Outer Row `e` | Inner Filter (`e2.dept = e.dept`) | Inner `AVG(salary)` | Condition `e.salary > avg` | Included? |\n|---|---|---|---|---|\n| `Alice (dept 10, 60k)` | Dept `10` (`60k, 40k`) | `50,000` | `60000 > 50000` (`TRUE`) | **Yes** |\n| `Bob (dept 10, 40k)` | Dept `10` (`60k, 40k`) | `50,000` | `40000 > 50000` (`FALSE`) | No |\n| `Cara (dept 20, 70k)` | Dept `20` (`70k, 90k`) | `80,000` | `70000 > 80000` (`FALSE`) | No |\n| `Dan (dept 20, 90k)` | Dept `20` (`70k, 90k`) | `80,000` | `90000 > 80000` (`TRUE`) | **Yes** |\n\n- Because the inner query references `e.department_id` from the outer table, it re-evaluates per outer row. *(On large tables, indexing `(department_id, salary)` or rewriting via a window function `AVG(salary) OVER (PARTITION BY department_id)` improves performance.)*",
      "studyGuide": {
        "concept": "A correlated subquery links inner and outer queries through a shared alias (`e.department_id`). Logically, the DBMS steps through every employee row one at a time, plugs that employee's department into the inner average calculation, and keeps the row only if its salary beats that specific department's average.",
        "memoryTrick": "Correlated trace = Outer picks 1 row `e` → passes `e.dept_id` inside → inner computes dept AVG → outer tests `>` → repeat!",
        "relatedQuestions": [
          "Q: Rewrite Query 2 using a CTE and Window Function (single scan). — `WITH DeptAvg AS (SELECT *, AVG(salary) OVER (PARTITION BY department_id) AS avg_sal FROM Employees) SELECT employee_id, employee_name, department_id, salary FROM DeptAvg WHERE salary > avg_sal;`",
          "Q: Rewrite Query 2 using a `JOIN` on a derived table. — Join `Employees e` with `(SELECT department_id, AVG(salary) AS avg_sal FROM Employees GROUP BY department_id) d ON e.department_id = d.department_id WHERE e.salary > d.avg_sal;`",
          "Q: What happens if a department has only one employee? — That employee's salary equals the department average, so `salary > avg` is `FALSE` and the row is not returned."
        ]
      }
    },
    {
      "id": "dbms-6m-26",
      "number": 26,
      "marks": 6,
      "topic": "DBMS Theory & SQL",
      "question": "What is Concurrency control in DBMS? Explain shared locks and exclusive locks with suitable examples. Also describe how locking helps maintain data consistency.",
      "answer": "### 1. Concurrency Control in DBMS\n\n**Concurrency Control** coordinates simultaneous execution of multiple transactions to maximize throughput while guaranteeing **Isolation** and **Consistency** (preventing lost updates, dirty reads, and inconsistent states).\n\n### 2. Shared Lock (`S-Lock`) vs. Exclusive Lock (`X-Lock`)\n\n| Feature | Shared Lock (`S-Lock`) | Exclusive Lock (`X-Lock`) |\n|---|---|---|\n| **Operation** | Reading data (`SELECT` / `read`) | Modifying data (`INSERT`, `UPDATE`, `DELETE`) |\n| **Concurrent Holders** | **Multiple** transactions simultaneously | **Only 1** transaction at a time |\n| **Blocking Effect** | Blocks incoming `X-Lock` requests | Blocks all other `S-Lock` and `X-Lock` requests |\n\n**Lock Compatibility Matrix:**\n\n| Requested \\ Held | Shared (`S`) | Exclusive (`X`) |\n|---|---|---|\n| **Shared (`S`)** | **Granted** | Wait |\n| **Exclusive (`X`)** | Wait | Wait |\n\n**Practical Example (Train Ticket Booking):**\n- *Shared Lock:* Two passengers checking availability of `seat_12` simultaneously both receive `S-Lock` without blocking each other.\n- *Exclusive Lock:* When Passenger A books `seat_12`, the DBMS grants `X-Lock`, blocking Passenger B from reading uncommitted status or double-booking the same seat.\n\n### 3. How Locking Maintains Data Consistency\n\n- **Prevents Lost Updates:** Serializes concurrent writes so one update cannot silently overwrite another.\n- **Prevents Dirty Reads:** Under **Strict 2PL**, `X-Lock`s stay held until `COMMIT`/`ROLLBACK`, hiding uncommitted writes.\n- **Ensures Serializability:** Forces interleaved transactions to produce the exact same valid state as serial execution.",
      "studyGuide": {
        "concept": "Locking enforces simple traffic rules on shared rows: readers don't clash with other readers (Shared lock), so many can read together, while a writer needs sole possession (Exclusive lock) so nobody reads half-baked changes or overwrites its work. Combining locks with Strict 2PL guarantees consistent, serializable outcomes.",
        "memoryTrick": "Compatibility Matrix: ONLY `S + S` = YES; any pair involving `X` (`S+X`, `X+S`, `X+X`) = WAIT!",
        "relatedQuestions": [
          "Q: What is lock granularity (row-level vs. table-level locking)? — Row-level locks allow higher concurrency with more lock-manager overhead; table-level locks have low overhead but reduce concurrency.",
          "Q: What is an Intent Lock (`IS` / `IX`) in multiple-granularity locking? — A lightweight table-level signal indicating that a transaction intends to acquire `S` or `X` locks on lower-level rows.",
          "Q: How does MVCC in PostgreSQL differ from pure lock-based concurrency control? — MVCC keeps row versions so readers don't need `S-Lock`s to block writers, though writers still acquire row-level `X-Lock`s against competing writers."
        ]
      }
    }
  ],
  "samplePapers": []
};
