using Microsoft.EntityFrameworkCore;
using ProjectArchiveApi.Models;

var builder = WebApplication.CreateBuilder(args);

var connStr = builder.Configuration.GetConnectionString("DefaultConnection") 
    ?? Environment.GetEnvironmentVariable("ConnectionStrings__DefaultConnection")
    ?? "Host=localhost;Port=5432;Database=archive_db;Username=postgres;Password=postgres";

builder.Services.AddDbContext<AppDbContext>(opt => opt.UseNpgsql(connStr));
builder.Services.AddCors(opt =>
{
    opt.AddDefaultPolicy(policy => policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

app.UseCors();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

app.MapGet("/health", () => Results.Ok(new {status = "ok"}));

app.MapGet("/api/projects", async (
    AppDbContext db,
    string? search,
    string? category,
    string? sortBy,
    string? order) =>
{
    var query = db.Projects.AsQueryable();

    if (!string.IsNullOrWhiteSpace(category) && category != "all") query = query.Where(p=>p.Category==category);
    if (!string.IsNullOrWhiteSpace(search))
    {
        var s = search.Trim().ToLower();
        query = query.Where(p => p.Title.ToLower().Contains(s));
    }
    var asc = string.Equals(order, "asc", StringComparison.OrdinalIgnoreCase);
    query = (sortBy?.ToLower(), asc) switch
    {
        ("name", true) => query.OrderBy(p=>p.Title),
        ("name", false) => query.OrderByDescending(p=>p.Title),
        ("date", true) => query.OrderBy(p=>p.UpdatedAt),
        _ => query.OrderByDescending(p=>p.UpdatedAt),
    };
    return Results.Ok(await query.ToListAsync());
});

app.MapPost("/api/projects", async (AppDbContext db, ProjectItem item) =>
{
    if (string.IsNullOrWhiteSpace(item.Title)) return Results.BadRequest(new {error = "Title is required"});

    item.Id = 0;
    item.Title = item.Title.Trim();
    item.Slug = string.IsNullOrWhiteSpace(item.Slug) 
        ? $"{item.Title.ToLower().Replace(" ", "-")}-{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}"
        : item.Slug.Trim();
    item.UpdatedAt = DateTime.UtcNow;

    db.Projects.Add(item);
    await db.SaveChangesAsync();
    return Results.Created($"/api/projects/{item.Id}", item);
});

app.MapDelete("/api/projects/{id:int}", async (AppDbContext db, int id) =>
{
    var entity = await db.Projects.FindAsync(id);
    if (entity is null) return Results.NotFound();

    db.Projects.Remove(entity);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.MapPut("/api/projects/{id:int}", async (AppDbContext db, int id, ProjectItem updated) =>
{
   if (string.IsNullOrEmpty(updated.Title)) return Results.BadRequest(new {error = "Title is required"});
    var entity = await db.Projects.FindAsync(id);
    if (entity is null) return Results.NotFound();

    entity.Title = updated.Title;
    entity.Category = string.IsNullOrWhiteSpace(updated.Category) ? entity.Category : updated.Category.Trim();
    entity.Summary = updated.Summary.Trim();
    entity.Owner = string.IsNullOrWhiteSpace(updated.Owner) ? entity.Owner : updated.Owner.Trim();
    entity.UpdatedAt = DateTime.UtcNow;

    await db.SaveChangesAsync();
    return Results.Ok(entity);
});

app.Run();