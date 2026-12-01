namespace ProjectArchiveApi.Models;

public class ProjectItem
{
    public int Id { get; set; }
    public string Slug { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Category { get; set; } = "Specs";
    public string Summary { get; set; } = string.Empty;
    public string Owner { get; set; } = "Team";
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}