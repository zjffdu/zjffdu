export interface Project {
  name: string;
  description: string;
  url: string;
  stars?: number;
  role?: string;
}

export const projects: Project[] = [
  {
    name: 'Apache Zeppelin',
    description: 'Web-based notebook for interactive data analytics and collaborative documents with SQL, Scala, Python, R and more.',
    url: 'https://github.com/apache/zeppelin',
    role: 'PMC Member & Committer',
  },
  {
    name: 'flink-sql-cookbook-on-zeppelin',
    description: 'Flink SQL Cookbook running on Apache Zeppelin.',
    url: 'https://github.com/zjffdu/flink-sql-cookbook-on-zeppelin',
    stars: 65,
  },
  {
    name: 'cassandra-fs',
    description: 'S3-like filesystem implementation on top of Apache Cassandra.',
    url: 'https://github.com/zjffdu/cassandra-fs',
    stars: 33,
  },
  {
    name: 'zeppelin_airflow',
    description: 'Integration between Apache Zeppelin and Apache Airflow.',
    url: 'https://github.com/zjffdu/zeppelin_airflow',
    stars: 14,
  },
  {
    name: 'flink-udf',
    description: 'User-defined functions for Apache Flink.',
    url: 'https://github.com/zjffdu/flink-udf',
    stars: 12,
  },
];
