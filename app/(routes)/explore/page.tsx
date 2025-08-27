"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Search, Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

function Page() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("all");

  const allSnippets = [
    {
      title:
        "Advanced JWT Authentication Middleware with Refresh Token Rotation",
      description:
        "Comprehensive Express.js middleware for JWT token validation with automatic refresh token rotation, blacklist management, and rate limiting",
      language: "Node.js",
      createdAt: new Date(),
      url: "/explore/eadsf",
      updatedAt: new Date(),
      author: "security_dev",
      tags: ["authentication", "jwt", "security", "middleware"],
      code: `const jwt = require('jsonwebtoken');
const redis = require('redis');
const client = redis.createClient();

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token provided' });
    
    // Check blacklist
    const isBlacklisted = await client.get(\`blacklist:\${token}\`);
    if (isBlacklisted) return res.status(401).json({ error: 'Token revoked' });
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};`,
    },
    {
      url: "/explore/easf",
      title:
        "High-Performance Database Connection Pool with Circuit Breaker Pattern",
      description:
        "PostgreSQL connection pool implementation with circuit breaker, health checks, and automatic failover for production environments",
      language: "Python",
      framework: "FastAPI",
      securityScore: 94,
      stars: 203,
      views: 1890,
      downloads: 67,
      lastUpdated: "1 week ago",
      author: "db_architect",
      tags: ["database", "postgresql", "connection-pool", "circuit-breaker"],
      code: `import asyncpg
import asyncio
from contextlib import asynccontextmanager
from enum import Enum

class CircuitState(Enum):
    CLOSED = "closed"
    OPEN = "open"
    HALF_OPEN = "half_open"

class DatabasePool:
    def __init__(self, dsn: str, min_size: int = 10, max_size: int = 20):
        self.dsn = dsn
        self.min_size = min_size
        self.max_size = max_size
        self.pool = None
        self.circuit_state = CircuitState.CLOSED
        self.failure_count = 0
        self.last_failure_time = None`,
    },
    {
      url: "/explore/asdas",
      title:
        "Distributed Rate Limiting with Redis and Sliding Window Algorithm",
      description:
        "Advanced rate limiting implementation using Redis with sliding window counter algorithm for precise rate control across multiple server instances",
      language: "Go",
      framework: "Gin",
      securityScore: 96,
      stars: 178,
      views: 3120,
      downloads: 134,
      lastUpdated: "3 days ago",
      author: "go_expert",
      tags: ["rate-limiting", "redis", "distributed", "algorithm"],
      code: `package middleware

import (
    "context"
    "fmt"
    "strconv"
    "time"
    
    "github.com/gin-gonic/gin"
    "github.com/go-redis/redis/v8"
)

type SlidingWindowRateLimiter struct {
    client     *redis.Client
    windowSize time.Duration
    limit      int64
}

func NewSlidingWindowRateLimiter(client *redis.Client, windowSize time.Duration, limit int64) *SlidingWindowRateLimiter {
    return &SlidingWindowRateLimiter{
        client:     client,
        windowSize: windowSize,
        limit:      limit,
    }
}`,
    },
    {
      url: "/explore/sdfsd",
      title: "Microservices Event Sourcing Pattern with CQRS Implementation",
      description:
        "Complete event sourcing and CQRS pattern implementation for microservices architecture with event store, projections, and saga orchestration",
      language: "C#",
      framework: ".NET Core",
      securityScore: 91,
      stars: 89,
      views: 1456,
      downloads: 45,
      lastUpdated: "5 days ago",
      author: "architect_pro",
      tags: ["event-sourcing", "cqrs", "microservices", "domain-driven-design"],
      code: `using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace EventSourcing.Core
{
    public abstract class AggregateRoot
    {
        private readonly List<IDomainEvent> _uncommittedEvents = new();
        
        public Guid Id { get; protected set; }
        public int Version { get; protected set; }
        
        public IReadOnlyList<IDomainEvent> UncommittedEvents => _uncommittedEvents.AsReadOnly();
        
        protected void RaiseEvent(IDomainEvent domainEvent)
        {
            _uncommittedEvents.Add(domainEvent);
            Apply(domainEvent);
        }`,
    },
    {
      url: "/explore/asdas",
      title: "GraphQL Federation Gateway with Schema Stitching and Caching",
      description:
        "Production-ready GraphQL federation gateway implementation with automatic schema stitching, intelligent caching, and performance monitoring",
      language: "TypeScript",
      framework: "Apollo Server",
      securityScore: 93,
      stars: 267,
      views: 4230,
      downloads: 198,
      lastUpdated: "1 day ago",
      author: "graphql_ninja",
      tags: ["graphql", "federation", "gateway", "caching"],
      code: `import { ApolloGateway, IntrospectAndCompose } from '@apollo/gateway';
import { ApolloServer } from 'apollo-server-express';
import { RedisCache } from 'apollo-server-cache-redis';
import express from 'express';

const gateway = new ApolloGateway({
  supergraphSdl: new IntrospectAndCompose({
    subgraphs: [
      { name: 'users', url: 'http://users-service:4001/graphql' },
      { name: 'products', url: 'http://products-service:4002/graphql' },
      { name: 'orders', url: 'http://orders-service:4003/graphql' },
    ],
  }),
  buildService({ url }) {
    return new RemoteGraphQLDataSource({
      url,
      willSendRequest({ request, context }) {
        request.http.headers.set('user-id', context.userId);
      },
    });
  },
});`,
    },
    {
      url: "/explore/dfsdf",
      title: "Kubernetes Operator for Database Schema Migrations",
      description:
        "Custom Kubernetes operator written in Go for managing database schema migrations across multiple environments with rollback capabilities",
      language: "Go",
      framework: "Kubernetes",
      securityScore: 89,
      stars: 124,
      views: 2100,
      downloads: 78,
      lastUpdated: "1 week ago",
      author: "k8s_operator",
      tags: ["kubernetes", "operator", "database", "migrations"],
      code: `package controllers

import (
    "context"
    "fmt"
    
    "k8s.io/apimachinery/pkg/runtime"
    ctrl "sigs.k8s.io/controller-runtime"
    "sigs.k8s.io/controller-runtime/pkg/client"
    "sigs.k8s.io/controller-runtime/pkg/log"
    
    migrationv1 "github.com/example/migration-operator/api/v1"
)

type MigrationReconciler struct {
    client.Client
    Scheme *runtime.Scheme
}

func (r *MigrationReconciler) Reconcile(ctx context.Context, req ctrl.Request) (ctrl.Result, error) {
    log := log.FromContext(ctx)
    
    var migration migrationv1.Migration
    if err := r.Get(ctx, req.NamespacedName, &migration); err != nil {
        return ctrl.Result{}, client.IgnoreNotFound(err)
    }`,
    },
  ];

  const languages = [
    "all",
    "Node.js",
    "Python",
    "Go",
    "TypeScript",
    "C#",
    "Java",
    "Rust",
    "PHP",
  ];

  const sortedSnippets = allSnippets.filter((snippet) => {
    const matchesSearch =
      snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      snippet.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      snippet.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesLanguage =
      selectedLanguage === "all" || snippet.language === selectedLanguage;

    return matchesSearch && matchesLanguage;
  });

  return (
    <>
      {/* Main Content */}
      <main className="flex-1 overflow-auto mx-10">
        {/* Header */}
        <header className="p-6 mx-16">
          <div className="flex flex-col space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Explore Code Snippets
              </h1>
              <p className="text-muted-foreground mt-1">
                Discover and search through our curated collection of
                server-side code
              </p>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col lg:flex-row gap-4 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, description, or tags..."
                className="pl-10 bg-input border-border font-mono"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <Select
                value={selectedLanguage}
                onValueChange={setSelectedLanguage}
              >
                <SelectTrigger className="w-40 font-mono">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang} value={lang} className="font-mono">
                      {lang === "all" ? "All Languages" : lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Results count */}
            <div className="text-sm text-muted-foreground font-mono">
              {sortedSnippets.length} snippet
              {sortedSnippets.length !== 1 ? "s" : ""} found
            </div>
          </div>
          {/* </div> */}
        </header>

        {/* Code Snippets Grid */}
        <section className="p-6">
          <div className="grid gap-6 grid-col-1 md:grid-cols-2 lg:grid-cols-3">
            {sortedSnippets.map((snippet, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all duration-200 hover:shadow-lg p-4 flex flex-col justify-between gap-3"
              >
                <CardTitle className="text-xl font-mono leading-tight line-clamp-2">
                  <Link href={snippet.url}>{snippet.title}</Link>
                </CardTitle>

                <CardDescription className="text-base leading-relaxed text-pretty h-24">
                  {snippet.description.substring(0, 200)}
                </CardDescription>

                {/* Tags and Language */}
                <div className="text-xs relative flex items-center gap-2 overflow-hidden w-full">
                  <Badge variant="secondary" className="font-mono text-xs">
                    {snippet.language}
                  </Badge>
                  {snippet.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="font-mono text-xs bg-muted/30"
                    >
                      {tag}
                    </Badge>
                  ))}
                  <div className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-card to-transparent pointer-events-none" />
                </div>
                {/* Author and Date */}
                {/* <div className="flex items-center justify-between w-full text-xs text-muted-foreground">
                  <span className="font-mono">by {snippet.author}</span>
                  <span className="font-mono">{snippet.lastUpdated}</span>
                </div> */}
              </Card>
            ))}
          </div>

          {sortedSnippets.length === 0 && (
            <div className="text-center py-12">
              <Code2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No snippets found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms or filters
              </p>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default Page;
