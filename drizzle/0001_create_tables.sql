CREATE TABLE `chapters` (
`id` int AUTO_INCREMENT NOT NULL,
`chapterNumber` int NOT NULL,
`title` varchar(255) NOT NULL,
`description` text,
`content` text,
`conceptCards` json NOT NULL,
`diagramSvg` text,
`createdAt` timestamp NOT NULL DEFAULT (now()),
`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
CONSTRAINT `chapters_id` PRIMARY KEY(`id`),
CONSTRAINT `chapters_chapterNumber_unique` UNIQUE(`chapterNumber`)
);
--> statement-breakpoint
CREATE TABLE `quizResponses` (
`id` int AUTO_INCREMENT NOT NULL,
`userId` int NOT NULL,
`chapterId` int NOT NULL,
`questionId` varchar(64) NOT NULL,
`selectedAnswer` varchar(255),
`isCorrect` int NOT NULL,
`attemptNumber` int NOT NULL,
`createdAt` timestamp NOT NULL DEFAULT (now()),
CONSTRAINT `quizResponses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userProgress` (
`id` int AUTO_INCREMENT NOT NULL,
`userId` int NOT NULL,
`chapterId` int NOT NULL,
`isCompleted` int NOT NULL,
`quizScore` float NOT NULL,
`quizAttempts` int NOT NULL,
`lastAttemptAt` timestamp,
`completedAt` timestamp,
`createdAt` timestamp NOT NULL DEFAULT (now()),
`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
CONSTRAINT `userProgress_id` PRIMARY KEY(`id`)
);
