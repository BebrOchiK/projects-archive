using System.Dynamic;
using Microsoft.EntityFrameworkCore;
using ProjectArchiveApi.Models;
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}
    public DbSet<ProjectItem> Projects => Set<ProjectItem>();
}